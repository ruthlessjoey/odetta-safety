"use strict";
window.OdettaCrypto=(()=>{
 const ITER=310000, enc=new TextEncoder(), dec=new TextDecoder("utf-8",{fatal:true});
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const b64=a=>{let s="";for(let i=0;i<a.length;i+=0x8000)s+=String.fromCharCode(...a.subarray(i,i+0x8000));return btoa(s)};
 const unb64=s=>{if(typeof s!=="string"||s.length>40000000)throw Error("Invalid encoded data");let r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a};
 async function derive(pass,salt,iterations=ITER){if(typeof pass!=="string"||pass.length<8)throw Error("Passphrase must be at least 8 characters");if(!Number.isInteger(iterations)||iterations<200000||iterations>1000000)throw Error("Unsupported KDF settings");let m=await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
 async function encrypt(key,obj){let iv=random(12),buf=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,enc.encode(JSON.stringify(obj)));return{iv:b64(iv),ciphertext:b64(new Uint8Array(buf))}}
 async function decrypt(key,box){if(!box||typeof box.iv!=="string"||typeof box.ciphertext!=="string")throw Error("Invalid encrypted payload");let iv=unb64(box.iv);if(iv.length!==12)throw Error("Invalid IV");let p=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,unb64(box.ciphertext));return JSON.parse(dec.decode(p))}
 async function makeBackup(pass,payload){let salt=random(16),key=await derive(pass,salt),box=await encrypt(key,payload);return{format:"ODETTA_SAFETY_BACKUP",version:2,kdf:"PBKDF2-SHA-256",iterations:ITER,cipher:"AES-256-GCM",salt:b64(salt),...box,createdAt:new Date().toISOString()}}
 async function readBackup(pass,e){if(!e||e.format!=="ODETTA_SAFETY_BACKUP"||e.version!==2||e.kdf!=="PBKDF2-SHA-256"||e.cipher!=="AES-256-GCM")throw Error("Unsupported backup format");let s=unb64(e.salt);if(s.length!==16)throw Error("Invalid backup salt");try{return await decrypt(await derive(pass,s,e.iterations),e)}catch(_){throw Error("Wrong backup passphrase or damaged backup")}}
 return{ITER,random,b64,unb64,derive,encrypt,decrypt,makeBackup,readBackup};
})();