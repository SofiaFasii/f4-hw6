parcelRequire=function(e,r,t,n){var i,o="function"==typeof parcelRequire&&parcelRequire,u="function"==typeof require&&require;function f(t,n){if(!r[t]){if(!e[t]){var i="function"==typeof parcelRequire&&parcelRequire;if(!n&&i)return i(t,!0);if(o)return o(t,!0);if(u&&"string"==typeof t)return u(t);var c=new Error("Cannot find module '"+t+"'");throw c.code="MODULE_NOT_FOUND",c}p.resolve=function(r){return e[t][1][r]||r},p.cache={};var l=r[t]=new f.Module(t);e[t][0].call(l.exports,p,l,l.exports,this)}return r[t].exports;function p(e){return f(p.resolve(e))}}f.isParcelRequire=!0,f.Module=function(e){this.id=e,this.bundle=f,this.exports={}},f.modules=e,f.cache=r,f.parent=o,f.register=function(r,t){e[r]=[function(e,r){r.exports=t},{}]};for(var c=0;c<t.length;c++)try{f(t[c])}catch(e){i||(i=e)}if(t.length){var l=f(t[t.length-1]);"object"==typeof exports&&"undefined"!=typeof module?module.exports=l:"function"==typeof define&&define.amd?define(function(){return l}):n&&(this[n]=l)}if(parcelRequire=f,i)throw i;return f}({"lrjy":[function(require,module,exports) {
"use strict";function e(e){document.body.innerHTML+="<p>".concat(e,"</p>")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=e;
},{}],"QOLQ":[function(require,module,exports) {
"use strict";function e(e,t){return e+t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=e;
},{}],"zdiE":[function(require,module,exports) {
"use strict";function e(e,t){return e-t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=e;
},{}],"jNKe":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.multiply=void 0;const e=(e,t)=>e*t;exports.multiply=e;
},{}],"rnuk":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.divide=void 0;const e=(e,t)=>e/t;exports.divide=e;
},{}],"qZb2":[function(require,module,exports) {
const e="hello",l="bye",o=()=>"hello",b=()=>"bye";module.exports={hello:o,bye:b};
},{}],"QvaY":[function(require,module,exports) {
"use strict";var e=d(require("./printResult")),u=d(require("./add")),t=d(require("./subtract")),r=require("./multiply"),l=require("./divide");function d(e){return e&&e.__esModule?e:{default:e}}const i=require("./greeter");(0,e.default)(i.hello()),(0,e.default)(i.bye());let a=10,f=5;(0,e.default)((0,u.default)(a,f)),(0,e.default)((0,t.default)(a,f)),(0,e.default)((0,r.multiply)(a,f)),(0,e.default)((0,l.divide)(a,f));
},{"./printResult":"lrjy","./add":"QOLQ","./subtract":"zdiE","./multiply":"jNKe","./divide":"rnuk","./greeter":"qZb2"}]},{},["QvaY"], null)
//# sourceMappingURL=/js.24fff8c9.js.map