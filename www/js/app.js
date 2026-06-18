/*! LAB.js (LABjs :: Loading And Blocking JavaScript)
    v2.0.3 (c) Kyle Simpson
    MIT License
*/
function(a){function b(a){return"[object Function]"==Object.prototype.toString.call(a)}function c(a){return"[object Array]"==Object.prototype.toString.call(a)}function d(a,b){var c=/^\w+\:\/\//;return/^\/\/\/?/.test(a)?a=location.protocol+a:c.test(a)||"/"==a.charAt(0)||(a=(b||"")+a),c.test(a)?a:("/"==a.charAt(0)?r:q)+a}function e(a,b){for(var c in a)a.hasOwnProperty(c)&&(b[c]=a[c]);return b}function f(a){for(var b=!1,c=0;c<a.scripts.length;c++)a.scripts[c].ready&&a.scripts[c].exec_trigger&&(b=!0,a.scripts[c].exec_trigger(),a.scripts[c].exec_trigger=null);return b}function g(a,b,c,d){a.onload=a.onreadystatechange=function(){a.readyState&&"complete"!=a.readyState&&"loaded"!=a.readyState||b[c]||(a.onload=a.onreadystatechange=null,d())}}function h(a){a.ready=a.finished=!0;for(var b=0;b<a.finished_listeners.length;b++)a.finished_listeners[b]();a.ready_listeners=[],a.finished_listeners=[]}function i(a,b,c,d,e){setTimeout(function(){var f,h,i=b.real_src;if("item"in s){if(!s[0])return void setTimeout(arguments.callee,25);s=s[0]}f=document.createElement("script"),b.type&&(f.type=b.type),b.charset&&(f.charset=b.charset),e?w?(c.elem=f,v?(f.preload=!0,f.onpreload=d):f.onreadystatechange=function(){"loaded"==f.readyState&&d()},f.src=i):e&&0==i.indexOf(r)&&a[l]?(h=new XMLHttpRequest,h.onreadystatechange=function(){4==h.readyState&&(h.onreadystatechange=function(){},c.text=h.responseText+"\n//@ sourceURL="+i,d())},h.open("GET",i),h.send()):(f.type="text/cache-script",g(f,c,"ready",function(){s.removeChild(f),d()}),f.src=i,s.insertBefore(f,s.firstChild)):x?(f.async=!1,g(f,c,"finished",d),f.src=i,s.insertBefore(f,s.firstChild)):(g(f,c,"finished",d),f.src=i,s.insertBefore(f,s.firstChild))},0)}function j(){function q(a,b,c){function d(){null!=e&&(e=null,h(c))}var e;A[b.src].finished||(a[n]||(A[b.src].finished=!0),e=c.elem||document.createElement("script"),b.type&&(e.type=b.type),b.charset&&(e.charset=b.charset),g(e,c,"finished",d),c.elem?c.elem=null:c.text?(e.onload=e.onreadystatechange=null,e.text=c.text):e.src=b.real_src,s.insertBefore(e,s.firstChild),c.text&&d())}function r(a,b,c,e){var f,g,j=function(){b.ready_cb(b,function(){q(a,b,f)})},k=function(){b.finished_cb(b,c)};b.src=d(b.src,a[p]),b.real_src=b.src+(a[o]?(/\?.*$/.test(b.src)?"&_":"?_")+~~(1e9*Math.random())+"=":""),A[b.src]||(A[b.src]={items:[],finished:!1}),g=A[b.src].items,a[n]||0==g.length?(f=g[g.length]={ready:!1,finished:!1,ready_listeners:[j],finished_listeners:[k]},i(a,b,f,e?function(){f.ready=!0;for(var a=0;a<f.ready_listeners.length;a++)f.ready_listeners[a]();f.ready_listeners=[]}:function(){h(f)},e)):(f=g[0],f.finished?k():f.finished_listeners.push(k))}function t(){function a(a,b){a.ready=!0,a.exec_trigger=b,g()}function d(a,b){a.ready=a.finished=!0,a.exec_trigger=null;for(var c=0;c<b.scripts.length;c++)if(!b.scripts[c].finished)return;b.finished=!0,g()}function g(){for(;n<l.length;)if(b(l[n]))try{l[n++]()}catch(a){}else{if(!l[n].finished){if(f(l[n]))continue;break}n++}n==l.length&&(o=!1,j=!1)}function h(){j&&j.scripts||l.push(j={scripts:[],finished:!0})}var i,j,k=e(v,{}),l=[],n=0,o=!1;return i={script:function(){for(var f=0;f<arguments.length;f++)!function(f,g){var l;c(f)||(g=[f]);for(var n=0;n<g.length;n++)h(),f=g[n],b(f)&&(f=f()),f&&(c(f)?(l=[].slice.call(f),l.unshift(n,1),[].splice.apply(g,l),n--):("string"==typeof f&&(f={src:f}),f=e(f,{ready:!1,ready_cb:a,finished:!1,finished_cb:d}),j.finished=!1,j.scripts.push(f),r(k,f,j,x&&o),o=!0,k[m]&&i.wait()))}(arguments[f],arguments[f]);return i},wait:function(){if(arguments.length>0){for(var a=0;a<arguments.length;a++)l.push(arguments[a]);j=l[l.length-1]}else j=!1;return g(),i}},{script:i.script,wait:i.wait,setOptions:function(a){return e(a,k),i}}}var u,v={},x=w||y,z=[],A={};return v[l]=!0,v[m]=!1,v[n]=!1,v[o]=!1,v[p]="",u={setGlobalDefaults:function(a){return e(a,v),u},setOptions:function(){return t().setOptions.apply(null,arguments)},script:function(){return t().script.apply(null,arguments)},wait:function(){return t().wait.apply(null,arguments)},queueScript:function(){return z[z.length]={type:"script",args:[].slice.call(arguments)},u},queueWait:function(){return z[z.length]={type:"wait",args:[].slice.call(arguments)},u},runQueue:function(){for(var a,b=u,c=z.length,d=c;--d>=0;)a=z.shift(),b=b[a.type].apply(null,a.args);return b},noConflict:function(){return a.$LAB=k,u},sandbox:function(){return j()}}}var k=a.$LAB,l="UseLocalXHR",m="AlwaysPreserveOrder",n="AllowDuplicates",o="CacheBust",p="BasePath",q=/^[^?#]*\//.exec(location.href)[0],r=/^\w+\:\/\/\/?[^\/]+/.exec(q)[0],s=document.head||document.getElementsByTagName("head"),t=a.opera&&"[object Opera]"==Object.prototype.toString.call(a.opera)||"MozAppearance"in document.documentElement.style,u=document.createElement("script"),v="boolean"==typeof u.preload,w=v||u.readyState&&"uninitialized"==u.readyState,x=!w&&u.async===!0,y=!w&&!x&&!t;a.$LAB=j(),function(a,b,c){null==document.readyState&&document[a]&&(document.readyState="loading",document[a](b,c=function(){document.removeEventListener(b,c,!1),document.readyState="complete"},!1))}("addEventListener","DOMContentLoaded")}(this),function(a){function b(b){if("string"==typeof b.data&&(b.data={keys:b.data}),b.data&&b.data.keys&&"string"==typeof b.data.keys){var c=b.handler,d=b.data.keys.toLowerCase().split(" ");b.handler=function(b){if(this===b.target||!(a.hotkeys.options.filterInputAcceptingElements&&a.hotkeys.textInputTypes.test(b.target.nodeName)||a.hotkeys.options.filterContentEditable&&a(b.target).attr("contenteditable")||a.hotkeys.options.filterTextInputs&&a.inArray(b.target.type,a.hotkeys.textAcceptingInputTypes)>-1)){var e="keypress"!==b.type&&a.hotkeys.specialKeys[b.which],f=String.fromCharCode(b.which).toLowerCase(),g="",h={};a.each(["alt","ctrl","shift"],function(a,c){b[c+"Key"]&&e!==c&&(g+=c+"+")}),b.metaKey&&!b.ctrlKey&&"meta"!==e&&(g+="meta+"),b.metaKey&&"meta"!==e&&g.indexOf("alt+ctrl+shift+")>-1&&(g=g.replace("alt+ctrl+shift+","hyper+")),e?h[g+e]=!0:(h[g+f]=!0,h[g+a.hotkeys.shiftNums[f]]=!0,"shift+"===g&&(h[a.hotkeys.shiftNums[f]]=!0));for(var i=0,j=d.length;i<j;i++)if(h[d[i]])return c.apply(this,arguments)}}}}a.hotkeys={version:"0.2.0",specialKeys:{8:"backspace",9:"tab",10:"return",13:"return",16:"shift",17:"ctrl",18:"alt",19:"pause",20:"capslock",27:"esc",32:"space",33:"pageup",34:"pagedown",35:"end",36:"home",37:"left",38:"up",39:"right",40:"down",45:"insert",46:"del",59:";",61:"=",96:"0",97:"1",98:"2",99:"3",100:"4",101:"5",102:"6",103:"7",104:"8",105:"9",106:"*",107:"+",109:"-",110:".",111:"/",112:"f1",113:"f2",114:"f3",115:"f4",116:"f5",117:"f6",118:"f7",119:"f8",120:"f9",121:"f10",122:"f11",123:"f12",144:"numlock",145:"scroll",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},shiftNums:{"`":"~",1:"!",2:"@",3:"#",4:"$",5:"%",6:"^",7:"&",8:"*",9:"(",0:")","-":"_","=":"+",";":": ","'":'"',",":"<",".":">","/":"?","\\":"|"},textAcceptingInputTypes:["text","password","number","email","url","range","date","month","week","time","datetime","datetime-local","search","color","tel"],textInputTypes:/textarea|input|select/i,options:{filterInputAcceptingElements:!0,filterTextInputs:!0,filterContentEditable:!0}},a.each(["keydown","keyup","keypress"],function(){a.event.special[this]={add:b}})}(jQuery||this.jQuery||window.jQuery),function(a){"object"==typeof exports&&"undefined"!=typeof module?module.exports=a():"function"==typeof define&&define.amd?define([],a):("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).Push=a()}(function(){return function a(b,c,d){function e(g,h){if(!c[g]){if(!b[g]){var i="function"==typeof require&&require;if(!h&&i)return i(g,!0);if(f)return f(g,!0);var j=new Error("Cannot find module '"+g+"'");throw j.code="MODULE_NOT_FOUND",j}var k=c[g]={exports:{}};b[g][0].call(k.exports,function(a){return e(b[g][1][a]||a)},k,k.exports,a,b,c,d)}return c[g].exports}for(var f="function"==typeof require&&require,g=0;g<d.length;g++)e(d[g]);return e}({1:[function(a,b,c){"use strict";Object.defineProperty(c,"__esModule",{value:!0}),c.default={errors:{incompatible:"PushError: Push.js is incompatible with browser.",invalid_plugin:"PushError: plugin class missing from plugin manifest (invalid plugin). Please check the documentation.",invalid_title:"PushError: title of notification must be a string",permission_denied:"PushError: permission request declined",sw_notification_error:"PushError: could not show a ServiceWorker notification due to the following reason: ",sw_registration_error:"PushError: could not register the ServiceWorker due to the following reason: ",unknown_interface:"PushError: unable to create notification: unknown interface"}}},{}],2:[function(a,b,c){"use strict";function d(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(c,"__esModule",{value:!0});var e=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),f=function(){function a(b){d(this,a),this._win=b,this.DEFAULT="default",this.GRANTED="granted",this.DENIED="denied",this._permissions=[this.GRANTED,this.DEFAULT,this.DENIED]}return e(a,[{key:"request",value:function(a,b){var c=this,d=this.get(),e=function(d){d===c.GRANTED||0===d?a&&a():b&&b()};d!==this.DEFAULT?e(d):this._win.Notification&&this._win.Notification.requestPermission?this._win.Notification.requestPermission().then(e).catch(function(){b&&b()}):this._win.webkitNotifications&&this._win.webkitNotifications.checkPermission?this._win.webkitNotifications.requestPermission(e):a&&a()}},{key:"has",value:function(){return this.get()===this.GRANTED}},{key:"get",value:function(){return this._win.Notification&&this._win.Notification.permission?this._win.Notification.permission:this._win.webkitNotifications&&this._win.webkitNotifications.checkPermission?this._permissions[this._win.webkitNotifications.checkPermission()]:navigator.mozNotification?this.GRANTED:this._win.external&&this._win.external.msIsSiteMode?this._win.external.msIsSiteMode()?this.GRANTED:this.DEFAULT:this.GRANTED}}]),a}();c.default=f},{}],3:[function(a,b,c){"use strict";function d(a){return a&&a.__esModule?a:{default:a}}function e(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(c,"__esModule",{value:!0});var f=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),g=d(a("./Messages")),h=d(a("./Permission")),i=d(a("./Util")),j=d(a("./agents/DesktopAgent")),k=d(a("./agents/MobileChromeAgent")),l=d(a("./agents/MobileFirefoxAgent")),m=d(a("./agents/MSAgent")),n=d(a("./agents/WebKitAgent")),o=function(){function a(b){e(this,a),this._currentId=0,this._notifications={},this._win=b,this.Permission=new h.default(b),this._agents={desktop:new j.default(b),chrome:new k.default(b),firefox:new l.default(b),ms:new m.default(b),webkit:new n.default(b)},this._configuration={serviceWorker:"/serviceWorker.min.js",fallback:function(a){}}}return f(a,[{key:"_closeNotification",value:function(a){var b=!0,c=this._notifications[a];if(void 0!==c){if(b=this._removeNotification(a),this._agents.desktop.isSupported())this._agents.desktop.close(c);else if(this._agents.webkit.isSupported())this._agents.webkit.close(c);else{if(!this._agents.ms.isSupported())throw b=!1,new Error(g.default.errors.unknown_interface);this._agents.ms.close()}return b}return!1}},{key:"_addNotification",value:function(a){var b=this._currentId;return this._notifications[b]=a,this._currentId++,b}},{key:"_removeNotification",value:function(a){var b=!1;return this._notifications.hasOwnProperty(a)&&(delete this._notifications[a],b=!0),b}},{key:"_prepareNotification",value:function(a,b){var c=this,d=void 0;return d={get:function(){return c._notifications[a]},close:function(){c._closeNotification(a)}},b.timeout&&setTimeout(function(){d.close()},b.timeout),d}},{key:"_serviceWorkerCallback",value:function(a,b,c){var d=this,e=this._addNotification(a[a.length-1]);navigator.serviceWorker.addEventListener("message",function(a){var b=JSON.parse(a.data);"close"===b.action&&Number.isInteger(b.id)&&d._removeNotification(b.id)}),c(this._prepareNotification(e,b))}},{key:"_createCallback",value:function(a,b,c){var d=this,e=void 0,f=null;if(b=b||{},e=function(a){d._removeNotification(a),i.default.isFunction(b.onClose)&&b.onClose.call(d,f)},this._agents.desktop.isSupported())try{f=this._agents.desktop.create(a,b)}catch(e){var g=this._currentId,h=this.config().serviceWorker,j=function(a){return d._serviceWorkerCallback(a,b,c)};this._agents.chrome.isSupported()&&this._agents.chrome.create(g,a,b,h,j)}else this._agents.webkit.isSupported()?f=this._agents.webkit.create(a,b):this._agents.firefox.isSupported()?this._agents.firefox.create(a,b):this._agents.ms.isSupported()?f=this._agents.ms.create(a,b):(b.title=a,this.config().fallback(b));if(null!==f){var k=this._addNotification(f),l=this._prepareNotification(k,b);i.default.isFunction(b.onShow)&&f.addEventListener("show",b.onShow),i.default.isFunction(b.onError)&&f.addEventListener("error",b.onError),i.default.isFunction(b.onClick)&&f.addEventListener("click",b.onClick),f.addEventListener("close",function(){e(k)}),f.addEventListener("cancel",function(){e(k)}),c(l)}c(null)}},{key:"create",value:function(a,b){var c=this,d=void 0;if(!i.default.isString(a))throw new Error(g.default.errors.invalid_title);return d=this.Permission.has()?function(d,e){try{c._createCallback(a,b,d)}catch(a){e(a)}}:function(d,e){c.Permission.request(function(){try{c._createCallback(a,b,d)}catch(a){e(a)}},function(){e(g.default.errors.permission_denied)})},new Promise(d)}},{key:"count",value:function(){var a=void 0,b=0;for(a in this._notifications)this._notifications.hasOwnProperty(a)&&b++;return b}},{key:"close",value:function(a){var b=void 0;for(b in this._notifications)if(this._notifications.hasOwnProperty(b)&&this._notifications[b].tag===a)return this._closeNotification(b)}},{key:"clear",value:function(){var a=void 0,b=!0;for(a in this._notifications)this._notifications.hasOwnProperty(a)&&(b=b&&this._closeNotification(a));return b}},{key:"supported",value:function(){var a=!1;for(var b in this._agents)this._agents.hasOwnProperty(b)&&(a=a||this._agents[b].isSupported());return a}},{key:"config",value:function(a){return(void 0!==a||null!==a&&i.default.isObject(a))&&i.default.objectMerge(this._configuration,a),this._configuration}},{key:"extend",value:function(a){var b,c={}.hasOwnProperty;if(!c.call(a,"plugin"))throw new Error(g.default.errors.invalid_plugin);c.call(a,"config")&&i.default.isObject(a.config)&&null!==a.config&&this.config(a.config),b=new(0,a.plugin)(this.config());for(var d in b)c.call(b,d)&&i.default.isFunction(b[d])&&(this[d]=b[d])}}]),a}();c.default=o},{"./Messages":1,"./Permission":2,"./Util":4,"./agents/DesktopAgent":6,"./agents/MSAgent":7,"./agents/MobileChromeAgent":8,"./agents/MobileFirefoxAgent":9,"./agents/WebKitAgent":10}],4:[function(a,b,c){"use strict";function d(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(c,"__esModule",{value:!0});var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(a){return typeof a}:function(a){return a&&"function"==typeof Symbol&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},f=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),g=function(){function a(){d(this,a)}return f(a,null,[{key:"isUndefined",value:function(a){return void 0===a}},{key:"isString",value:function(a){return"string"==typeof a}},{key:"isFunction",value:function(a){return a&&"[object Function]"==={}.toString.call(a)}},{key:"isObject",value:function(a){return"object"==(void 0===a?"undefined":e(a))}},{key:"objectMerge",value:function(a,b){for(var c in b)a.hasOwnProperty(c)&&this.isObject(a[c])&&this.isObject(b[c])?this.objectMerge(a[c],b[c]):a[c]=b[c]}}]),a}();c.default=g},{}],5:[function(a,b,c){"use strict";function d(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(c,"__esModule",{value:!0}),c.default=function a(b){d(this,a),this._win=b}},{}],6:[function(a,b,c){"use strict";function d(a){return a&&a.__esModule?a:{default:a}}function e(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}function f(a,b){if(!a)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!b||"object"!=typeof b&&"function"!=typeof b?a:b}function g(a,b){if("function"!=typeof b&&null!==b)throw new TypeError("Super expression must either be null or a function, not "+typeof b);a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),b&&(Object.setPrototypeOf?Object.setPrototypeOf(a,b):a.__proto__=b)}Object.defineProperty(c,"__esModule",{value:!0});var h=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),i=d(a("./AbstractAgent")),j=d(a("../Util")),k=function(a){function b(){return e(this,b),f(this,(b.__proto__||Object.getPrototypeOf(b)).apply(this,arguments))}return g(b,i.default),h(b,[{key:"isSupported",value:function(){return void 0!==this._win.Notification}},{key:"create",value:function(a,b){return new this._win.Notification(a,{icon:j.default.isString(b.icon)||j.default.isUndefined(b.icon)?b.icon:b.icon.x32,body:b.body,tag:b.tag,requireInteraction:b.requireInteraction})}},{key:"close",value:function(a){a.close()}}]),b}();c.default=k},{"../Util":4,"./AbstractAgent":5}],7:[function(a,b,c){"use strict";function d(a){return a&&a.__esModule?a:{default:a}}function e(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}function f(a,b){if(!a)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!b||"object"!=typeof b&&"function"!=typeof b?a:b}function g(a,b){if("function"!=typeof b&&null!==b)throw new TypeError("Super expression must either be null or a function, not "+typeof b);a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),b&&(Object.setPrototypeOf?Object.setPrototypeOf(a,b):a.__proto__=b)}Object.defineProperty(c,"__esModule",{value:!0});var h=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),i=d(a("./AbstractAgent")),j=d(a("../Util")),k=function(a){function b(){return e(this,b),f(this,(b.__proto__||Object.getPrototypeOf(b)).apply(this,arguments))}return g(b,i.default),h(b,[{key:"isSupported",value:function(){return void 0!==this._win.external&&void 0!==this._win.external.msIsSiteMode}},{key:"create",value:function(a,b){return this._win.external.msSiteModeClearIconOverlay(),this._win.external.msSiteModeSetIconOverlay(j.default.isString(b.icon)||j.default.isUndefined(b.icon)?b.icon:b.icon.x16,a),this._win.external.msSiteModeActivate(),null}},{key:"close",value:function(){this._win.external.msSiteModeClearIconOverlay()}}]),b}();c.default=k},{"../Util":4,"./AbstractAgent":5}],8:[function(a,b,c){"use strict";function d(a){return a&&a.__esModule?a:{default:a}}function e(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}function f(a,b){if(!a)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!b||"object"!=typeof b&&"function"!=typeof b?a:b}function g(a,b){if("function"!=typeof b&&null!==b)throw new TypeError("Super expression must either be null or a function, not "+typeof b);a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),b&&(Object.setPrototypeOf?Object.setPrototypeOf(a,b):a.__proto__=b)}Object.defineProperty(c,"__esModule",{value:!0});var h=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),i=d(a("./AbstractAgent")),j=d(a("../Util")),k=d(a("../Messages")),l=function(a){function b(){return e(this,b),f(this,(b.__proto__||Object.getPrototypeOf(b)).apply(this,arguments))}return g(b,i.default),h(b,[{key:"isSupported",value:function(){return void 0!==this._win.navigator&&void 0!==this._win.navigator.serviceWorker}},{key:"getFunctionBody",value:function(a){return a.toString().match(/function[^{]+{([\s\S]*)}$/)[1]}},{key:"create",value:function(a,b,c,d,e){var f=this;this._win.navigator.serviceWorker.register(d),this._win.navigator.serviceWorker.ready.then(function(d){var g={id:a,link:c.link,origin:document.location.href,onClick:j.default.isFunction(c.onClick)?f.getFunctionBody(c.onClick):"",onClose:j.default.isFunction(c.onClose)?f.getFunctionBody(c.onClose):""};void 0!==c.data&&null!==c.data&&(g=Object.assign(g,c.data)),d.showNotification(b,{icon:c.icon,body:c.body,vibrate:c.vibrate,tag:c.tag,data:g,requireInteraction:c.requireInteraction,silent:c.silent}).then(function(){d.getNotifications().then(function(a){d.active.postMessage(""),e(a)})}).catch(function(a){throw new Error(k.default.errors.sw_notification_error+a.message)})}).catch(function(a){throw new Error(k.default.errors.sw_registration_error+a.message)})}},{key:"close",value:function(){}}]),b}();c.default=l},{"../Messages":1,"../Util":4,"./AbstractAgent":5}],9:[function(a,b,c){"use strict";function d(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}function e(a,b){if(!a)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!b||"object"!=typeof b&&"function"!=typeof b?a:b}function f(a,b){if("function"!=typeof b&&null!==b)throw new TypeError("Super expression must either be null or a function, not "+typeof b);a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),b&&(Object.setPrototypeOf?Object.setPrototypeOf(a,b):a.__proto__=b)}Object.defineProperty(c,"__esModule",{value:!0});var g=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),h=function(a){return a&&a.__esModule?a:{default:a}}(a("./AbstractAgent")),i=function(a){function b(){return d(this,b),e(this,(b.__proto__||Object.getPrototypeOf(b)).apply(this,arguments))}return f(b,h.default),g(b,[{key:"isSupported",value:function(){return void 0!==this._win.navigator.mozNotification}},{key:"create",value:function(a,b){var c=this._win.navigator.mozNotification.createNotification(a,b.body,b.icon);return c.show(),c}}]),b}();c.default=i},{"./AbstractAgent":5}],10:[function(a,b,c){"use strict";function d(a,b){if(!(a instanceof b))throw new TypeError("Cannot call a class as a function")}function e(a,b){if(!a)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!b||"object"!=typeof b&&"function"!=typeof b?a:b}function f(a,b){if("function"!=typeof b&&null!==b)throw new TypeError("Super expression must either be null or a function, not "+typeof b);a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),b&&(Object.setPrototypeOf?Object.setPrototypeOf(a,b):a.__proto__=b)}Object.defineProperty(c,"__esModule",{value:!0});var g=function(){function a(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(b,c,d){return c&&a(b.prototype,c),d&&a(b,d),b}}(),h=function(a){return a&&a.__esModule?a:{default:a}}(a("./AbstractAgent")),i=function(a){function b(){return d(this,b),e(this,(b.__proto__||Object.getPrototypeOf(b)).apply(this,arguments))}return f(b,h.default),g(b,[{key:"isSupported",value:function(){return void 0!==this._win.webkitNotifications}},{key:"create",value:function(a,b){var c=this._win.webkitNotifications.createNotification(b.icon,a,b.body);return c.show(),c}},{key:"close",value:function(a){a.cancel()}}]),b}();c.default=i},{"./AbstractAgent":5}],11:[function(a,b,c){"use strict";var d=function(a){return a&&a.__esModule?a:{default:a}}(a("./classes/Push"));b.exports=new d.default("undefined"!=typeof window?window:void 0)},{"./classes/Push":3}]},{},[11])(11)}),function(a){"use strict";"function"==typeof define&&define.amd?define(["jquery"],a):"object"==typeof exports?module.exports=a(require("jquery")):a(jQuery)}(function(a){"use strict";var b="animsition",c={init:function(d){d=a.extend({inClass:"fade-in",outClass:"fade-out",inDuration:1500,outDuration:800,linkElement:".animsition-link",loading:!0,loadingParentElement:"body",loadingClass:"animsition-loading",loadingInner:"",timeout:!1,timeoutCountdown:5e3,onLoadEvent:!0,browser:["animation-duration","-webkit-animation-duration"],overlay:!1,overlayClass:"animsition-overlay-slide",overlayParentElement:"body",transition:function(a){window.location.href=a}},d),c.settings={timer:!1,data:{inClass:"animsition-in-class",inDuration:"animsition-in-duration",outClass:"animsition-out-class",outDuration:"animsition-out-duration",overlay:"animsition-overlay"},events:{inStart:"animsition.inStart",inEnd:"animsition.inEnd",outStart:"animsition.outStart",outEnd:"animsition.outEnd"}};var e=c.supportCheck.call(this,d);return e||!(d.browser.length>0)||e&&this.length?(c.optionCheck.call(this,d)&&a("."+d.overlayClass).length<=0&&c.addOverlay.call(this,d),d.loading&&a("."+d.loadingClass).length<=0&&c.addLoading.call(this,d),this.each(function(){var e=this,f=a(this),g=a(window),h=a(document);f.data(b)||(d=a.extend({},d),f.data(b,{options:d}),d.timeout&&c.addTimer.call(e),d.onLoadEvent&&g.on("load."+b,function(){c.settings.timer&&clearTimeout(c.settings.timer),c.in.call(e)}),g.on("pageshow."+b,function(a){a.originalEvent.persisted&&c.in.call(e)}),g.on("unload."+b,function(){}),h.on("click."+b,d.linkElement,function(b){b.preventDefault();var d=a(this),f=d.attr("href");2===b.which||b.metaKey||b.shiftKey||-1!==navigator.platform.toUpperCase().indexOf("WIN")&&b.ctrlKey?window.open(f,"_blank"):c.out.call(e,d,f)}))})):("console"in window||(window.console={},window.console.log=function(a){return a}),this.length||console.log("Animsition: Element does not exist on page."),e||console.log("Animsition: Does not support this browser."),c.destroy.call(this))},addOverlay:function(b){a(b.overlayParentElement).prepend('<div class="'+b.overlayClass+'"></div>')},addLoading:function(b){a(b.loadingParentElement).append('<div class="'+b.loadingClass+'">'+b.loadingInner+"</div>")},removeLoading:function(){var c=a(this),d=c.data(b).options;a(d.loadingParentElement).children("."+d.loadingClass).fadeOut().remove()},addTimer:function(){var d=this,e=a(this),f=e.data(b).options;c.settings.timer=setTimeout(function(){c.in.call(d),a(window).off("load."+b)},f.timeoutCountdown)},supportCheck:function(b){var c=a(this),d=b.browser,e=d.length,f=!1;0===e&&(f=!0);for(var g=0;e>g;g++)if("string"==typeof c.css(d[g])){f=!0;break}return f},optionCheck:function(b){var d=a(this);return!(!b.overlay&&!d.data(c.settings.data.overlay))},animationCheck:function(c,d,e){var f=a(this),g=f.data(b).options,h=typeof c,i=!d&&"number"===h,j=d&&"string"===h&&c.length>0;return i||j?c=c:d&&e?c=g.inClass:!d&&e?c=g.inDuration:d&&!e?c=g.outClass:d||e||(c=g.outDuration),c},in:function(){var d=this,e=a(this),f=e.data(b).options,g=e.data(c.settings.data.inDuration),h=e.data(c.settings.data.inClass),i=c.animationCheck.call(d,g,!1,!0),j=c.animationCheck.call(d,h,!0,!0),k=c.optionCheck.call(d,f),l=e.data(b).outClass;f.loading&&c.removeLoading.call(d),l&&e.removeClass(l),k?c.inOverlay.call(d,j,i):c.inDefault.call(d,j,i)},inDefault:function(b,d){var e=a(this);e.css({"animation-duration":d+"ms"}).addClass(b).trigger(c.settings.events.inStart).animateCallback(function(){e.removeClass(b).css({opacity:1}).trigger(c.settings.events.inEnd)})},inOverlay:function(d,e){var f=a(this),g=f.data(b).options;f.css({opacity:1}).trigger(c.settings.events.inStart),a(g.overlayParentElement).children("."+g.overlayClass).css({"animation-duration":e+"ms"}).addClass(d).animateCallback(function(){f.trigger(c.settings.events.inEnd)})},out:function(d,e){var f=this,g=a(this),h=g.data(b).options,i=d.data(c.settings.data.outClass),j=g.data(c.settings.data.outClass),k=d.data(c.settings.data.outDuration),l=g.data(c.settings.data.outDuration),m=i?i:j,n=k?k:l,o=c.animationCheck.call(f,m,!0,!1),p=c.animationCheck.call(f,n,!1,!1),q=c.optionCheck.call(f,h);g.data(b).outClass=o,q?c.outOverlay.call(f,o,p,e):c.outDefault.call(f,o,p,e)},outDefault:function(d,e,f){var g=a(this),h=g.data(b).options;g.css({"animation-duration":e+1+"ms"}).addClass(d).trigger(c.settings.events.outStart).animateCallback(function(){g.trigger(c.settings.events.outEnd),h.transition(f)})},outOverlay:function(d,e,f){var g=this,h=a(this),i=h.data(b).options,j=h.data(c.settings.data.inClass),k=c.animationCheck.call(g,j,!0,!0);a(i.overlayParentElement).children("."+i.overlayClass).css({"animation-duration":e+1+"ms"}).removeClass(k).addClass(d).trigger(c.settings.events.outStart).animateCallback(function(){h.trigger(c.settings.events.outEnd),i.transition(f)})},destroy:function(){return this.each(function(){var c=a(this);a(window).off("."+b),c.css({opacity:1}).removeData(b)})}};a.fn.animateCallback=function(b){var c="animationend webkitAnimationEnd";return this.each(function(){var d=a(this);d.on(c,function(){return d.off(c),b.call(this)})})},a.fn.animsition=function(d){return c[d]?c[d].apply(this,Array.prototype.slice.call(arguments,1)):"object"!=typeof d&&d?void a.error("Method "+d+" does not exist on jQuery."+b):c.init.apply(this,arguments)}}),function a(b,c,d){function e(g,h){if(!c[g]){if(!b[g]){var i="function"==typeof require&&require;if(!h&&i)return i(g,!0);if(f)return f(g,!0);var j=new Error("Cannot find module '"+g+"'");throw j.code="MODULE_NOT_FOUND",j}var k=c[g]={exports:{}};b[g][0].call(k.exports,function(a){var c=b[g][1][a];return e(c?c:a)},k,k.exports,a,b,c,d)}return c[g].exports}for(var f="function"==typeof require&&require,g=0;g<d.length;g++)e(d[g]);return e}({1:[function(a,b,c){"use strict";function d(a){a.fn.perfectScrollbar=function(a){return this.each(function(){if("object"==typeof a||void 0===a){var b=a;f.get(this)||e.initialize(this,b)}else{var c=a;"update"===c?e.update(this):"destroy"===c&&e.destroy(this)}})}}var e=a("../main"),f=a("../plugin/instances");if("function"==typeof define&&define.amd)define(["jquery"],d);else{var g=window.jQuery?window.jQuery:window.$;void 0!==g&&d(g)}b.exports=d},{"../main":7,"../plugin/instances":18}],2:[function(a,b,c){"use strict";function d(a,b){var c=a.className.split(" ");c.indexOf(b)<0&&c.push(b),a.className=c.join(" ")}function e(a,b){var c=a.className.split(" "),d=c.indexOf(b);d>=0&&c.splice(d,1),a.className=c.join(" ")}c.add=function(a,b){a.classList?a.classList.add(b):d(a,b)},c.remove=function(a,b){a.classList?a.classList.remove(b):e(a,b)},c.list=function(a){return a.classList?Array.prototype.slice.apply(a.classList):a.className.split(" ")}},{}],3:[function(a,b,c){"use strict";function d(a,b){return window.getComputedStyle(a)[b]}function e(a,b,c){
return"number"==typeof c&&(c=c.toString()+"px"),a.style[b]=c,a}function f(a,b){for(var c in b){var d=b[c];"number"==typeof d&&(d=d.toString()+"px"),a.style[c]=d}return a}var g={};g.e=function(a,b){var c=document.createElement(a);return c.className=b,c},g.appendTo=function(a,b){return b.appendChild(a),a},g.css=function(a,b,c){return"object"==typeof b?f(a,b):void 0===c?d(a,b):e(a,b,c)},g.matches=function(a,b){return void 0!==a.matches?a.matches(b):void 0!==a.matchesSelector?a.matchesSelector(b):void 0!==a.webkitMatchesSelector?a.webkitMatchesSelector(b):void 0!==a.mozMatchesSelector?a.mozMatchesSelector(b):void 0!==a.msMatchesSelector?a.msMatchesSelector(b):void 0},g.remove=function(a){void 0!==a.remove?a.remove():a.parentNode&&a.parentNode.removeChild(a)},g.queryChildren=function(a,b){return Array.prototype.filter.call(a.childNodes,function(a){return g.matches(a,b)})},b.exports=g},{}],4:[function(a,b,c){"use strict";var d=function(a){this.element=a,this.events={}};d.prototype.bind=function(a,b){void 0===this.events[a]&&(this.events[a]=[]),this.events[a].push(b),this.element.addEventListener(a,b,!1)},d.prototype.unbind=function(a,b){var c=void 0!==b;this.events[a]=this.events[a].filter(function(d){return!(!c||d===b)||(this.element.removeEventListener(a,d,!1),!1)},this)},d.prototype.unbindAll=function(){for(var a in this.events)this.unbind(a)};var e=function(){this.eventElements=[]};e.prototype.eventElement=function(a){var b=this.eventElements.filter(function(b){return b.element===a})[0];return void 0===b&&(b=new d(a),this.eventElements.push(b)),b},e.prototype.bind=function(a,b,c){this.eventElement(a).bind(b,c)},e.prototype.unbind=function(a,b,c){this.eventElement(a).unbind(b,c)},e.prototype.unbindAll=function(){for(var a=0;a<this.eventElements.length;a++)this.eventElements[a].unbindAll()},e.prototype.once=function(a,b,c){var d=this.eventElement(a),e=function(a){d.unbind(b,e),c(a)};d.bind(b,e)},b.exports=e},{}],5:[function(a,b,c){"use strict";b.exports=function(){function a(){return Math.floor(65536*(1+Math.random())).toString(16).substring(1)}return function(){return a()+a()+"-"+a()+"-"+a()+"-"+a()+"-"+a()+a()+a()}}()},{}],6:[function(a,b,c){"use strict";var d=a("./class"),e=a("./dom"),f=c.toInt=function(a){return parseInt(a,10)||0},g=c.clone=function(a){if(a){if(a.constructor===Array)return a.map(g);if("object"==typeof a){var b={};for(var c in a)b[c]=g(a[c]);return b}return a}return null};c.extend=function(a,b){var c=g(a);for(var d in b)c[d]=g(b[d]);return c},c.isEditable=function(a){return e.matches(a,"input,[contenteditable]")||e.matches(a,"select,[contenteditable]")||e.matches(a,"textarea,[contenteditable]")||e.matches(a,"button,[contenteditable]")},c.removePsClasses=function(a){for(var b=d.list(a),c=0;c<b.length;c++){var e=b[c];0===e.indexOf("ps-")&&d.remove(a,e)}},c.outerWidth=function(a){return f(e.css(a,"width"))+f(e.css(a,"paddingLeft"))+f(e.css(a,"paddingRight"))+f(e.css(a,"borderLeftWidth"))+f(e.css(a,"borderRightWidth"))},c.startScrolling=function(a,b){d.add(a,"ps-in-scrolling"),void 0!==b?d.add(a,"ps-"+b):(d.add(a,"ps-x"),d.add(a,"ps-y"))},c.stopScrolling=function(a,b){d.remove(a,"ps-in-scrolling"),void 0!==b?d.remove(a,"ps-"+b):(d.remove(a,"ps-x"),d.remove(a,"ps-y"))},c.env={isWebKit:"WebkitAppearance"in document.documentElement.style,supportsTouch:"ontouchstart"in window||window.DocumentTouch&&document instanceof window.DocumentTouch,supportsIePointer:null!==window.navigator.msMaxTouchPoints}},{"./class":2,"./dom":3}],7:[function(a,b,c){"use strict";var d=a("./plugin/destroy"),e=a("./plugin/initialize"),f=a("./plugin/update");b.exports={initialize:e,update:f,destroy:d}},{"./plugin/destroy":9,"./plugin/initialize":17,"./plugin/update":21}],8:[function(a,b,c){"use strict";b.exports={handlers:["click-rail","drag-scrollbar","keyboard","wheel","touch"],maxScrollbarLength:null,minScrollbarLength:null,scrollXMarginOffset:0,scrollYMarginOffset:0,suppressScrollX:!1,suppressScrollY:!1,swipePropagation:!0,useBothWheelAxes:!1,wheelPropagation:!1,wheelSpeed:1,theme:"default"}},{}],9:[function(a,b,c){"use strict";var d=a("../lib/helper"),e=a("../lib/dom"),f=a("./instances");b.exports=function(a){var b=f.get(a);b&&(b.event.unbindAll(),e.remove(b.scrollbarX),e.remove(b.scrollbarY),e.remove(b.scrollbarXRail),e.remove(b.scrollbarYRail),d.removePsClasses(a),f.remove(a))}},{"../lib/dom":3,"../lib/helper":6,"./instances":18}],10:[function(a,b,c){"use strict";function d(a,b){function c(a){return a.getBoundingClientRect()}var d=function(a){a.stopPropagation()};b.event.bind(b.scrollbarY,"click",d),b.event.bind(b.scrollbarYRail,"click",function(d){var e=d.pageY-window.pageYOffset-c(b.scrollbarYRail).top,h=e>b.scrollbarYTop?1:-1;g(a,"top",a.scrollTop+h*b.containerHeight),f(a),d.stopPropagation()}),b.event.bind(b.scrollbarX,"click",d),b.event.bind(b.scrollbarXRail,"click",function(d){var e=d.pageX-window.pageXOffset-c(b.scrollbarXRail).left,h=e>b.scrollbarXLeft?1:-1;g(a,"left",a.scrollLeft+h*b.containerWidth),f(a),d.stopPropagation()})}var e=a("../instances"),f=a("../update-geometry"),g=a("../update-scroll");b.exports=function(a){d(a,e.get(a))}},{"../instances":18,"../update-geometry":19,"../update-scroll":20}],11:[function(a,b,c){"use strict";function d(a,b){function c(c){var e=d+c*b.railXRatio,g=Math.max(0,b.scrollbarXRail.getBoundingClientRect().left)+b.railXRatio*(b.railXWidth-b.scrollbarXWidth);b.scrollbarXLeft=e<0?0:e>g?g:e;var h=f.toInt(b.scrollbarXLeft*(b.contentWidth-b.containerWidth)/(b.containerWidth-b.railXRatio*b.scrollbarXWidth))-b.negativeScrollAdjustment;j(a,"left",h)}var d=null,e=null,h=function(b){c(b.pageX-e),i(a),b.stopPropagation(),b.preventDefault()},k=function(){f.stopScrolling(a,"x"),b.event.unbind(b.ownerDocument,"mousemove",h)};b.event.bind(b.scrollbarX,"mousedown",function(c){e=c.pageX,d=f.toInt(g.css(b.scrollbarX,"left"))*b.railXRatio,f.startScrolling(a,"x"),b.event.bind(b.ownerDocument,"mousemove",h),b.event.once(b.ownerDocument,"mouseup",k),c.stopPropagation(),c.preventDefault()})}function e(a,b){function c(c){var e=d+c*b.railYRatio,g=Math.max(0,b.scrollbarYRail.getBoundingClientRect().top)+b.railYRatio*(b.railYHeight-b.scrollbarYHeight);b.scrollbarYTop=e<0?0:e>g?g:e;var h=f.toInt(b.scrollbarYTop*(b.contentHeight-b.containerHeight)/(b.containerHeight-b.railYRatio*b.scrollbarYHeight));j(a,"top",h)}var d=null,e=null,h=function(b){c(b.pageY-e),i(a),b.stopPropagation(),b.preventDefault()},k=function(){f.stopScrolling(a,"y"),b.event.unbind(b.ownerDocument,"mousemove",h)};b.event.bind(b.scrollbarY,"mousedown",function(c){e=c.pageY,d=f.toInt(g.css(b.scrollbarY,"top"))*b.railYRatio,f.startScrolling(a,"y"),b.event.bind(b.ownerDocument,"mousemove",h),b.event.once(b.ownerDocument,"mouseup",k),c.stopPropagation(),c.preventDefault()})}var f=a("../../lib/helper"),g=a("../../lib/dom"),h=a("../instances"),i=a("../update-geometry"),j=a("../update-scroll");b.exports=function(a){var b=h.get(a);d(a,b),e(a,b)}},{"../../lib/dom":3,"../../lib/helper":6,"../instances":18,"../update-geometry":19,"../update-scroll":20}],12:[function(a,b,c){"use strict";function d(a,b){function c(c,d){var e=a.scrollTop;if(0===c){if(!b.scrollbarYActive)return!1;if(0===e&&d>0||e>=b.contentHeight-b.containerHeight&&d<0)return!b.settings.wheelPropagation}var f=a.scrollLeft;if(0===d){if(!b.scrollbarXActive)return!1;if(0===f&&c<0||f>=b.contentWidth-b.containerWidth&&c>0)return!b.settings.wheelPropagation}return!0}var d=!1;b.event.bind(a,"mouseenter",function(){d=!0}),b.event.bind(a,"mouseleave",function(){d=!1});var g=!1;b.event.bind(b.ownerDocument,"keydown",function(j){if(!(j.isDefaultPrevented&&j.isDefaultPrevented()||j.defaultPrevented)){var k=f.matches(b.scrollbarX,":focus")||f.matches(b.scrollbarY,":focus");if(d||k){var l=document.activeElement?document.activeElement:b.ownerDocument.activeElement;if(l){if("IFRAME"===l.tagName)l=l.contentDocument.activeElement;else for(;l.shadowRoot;)l=l.shadowRoot.activeElement;if(e.isEditable(l))return}var m=0,n=0;switch(j.which){case 37:m=j.metaKey?-b.contentWidth:j.altKey?-b.containerWidth:-30;break;case 38:n=j.metaKey?b.contentHeight:j.altKey?b.containerHeight:30;break;case 39:m=j.metaKey?b.contentWidth:j.altKey?b.containerWidth:30;break;case 40:n=j.metaKey?-b.contentHeight:j.altKey?-b.containerHeight:-30;break;case 33:n=90;break;case 32:n=j.shiftKey?90:-90;break;case 34:n=-90;break;case 35:n=j.ctrlKey?-b.contentHeight:-b.containerHeight;break;case 36:n=j.ctrlKey?a.scrollTop:b.containerHeight;break;default:return}i(a,"top",a.scrollTop-n),i(a,"left",a.scrollLeft+m),h(a),(g=c(m,n))&&j.preventDefault()}}})}var e=a("../../lib/helper"),f=a("../../lib/dom"),g=a("../instances"),h=a("../update-geometry"),i=a("../update-scroll");b.exports=function(a){d(a,g.get(a))}},{"../../lib/dom":3,"../../lib/helper":6,"../instances":18,"../update-geometry":19,"../update-scroll":20}],13:[function(a,b,c){"use strict";function d(a,b){function c(c,d){var e=a.scrollTop;if(0===c){if(!b.scrollbarYActive)return!1;if(0===e&&d>0||e>=b.contentHeight-b.containerHeight&&d<0)return!b.settings.wheelPropagation}var f=a.scrollLeft;if(0===d){if(!b.scrollbarXActive)return!1;if(0===f&&c<0||f>=b.contentWidth-b.containerWidth&&c>0)return!b.settings.wheelPropagation}return!0}function d(a){var b=a.deltaX,c=-1*a.deltaY;return void 0!==b&&void 0!==c||(b=-1*a.wheelDeltaX/6,c=a.wheelDeltaY/6),a.deltaMode&&1===a.deltaMode&&(b*=10,c*=10),b!==b&&c!==c&&(b=0,c=a.wheelDelta),a.shiftKey?[-c,-b]:[b,c]}function e(b,c){var d=a.querySelector("textarea:hover, select[multiple]:hover, .ps-child:hover");if(d){if(!window.getComputedStyle(d).overflow.match(/(scroll|auto)/))return!1;var e=d.scrollHeight-d.clientHeight;if(e>0&&!(0===d.scrollTop&&c>0||d.scrollTop===e&&c<0))return!0;var f=d.scrollLeft-d.clientWidth;if(f>0&&!(0===d.scrollLeft&&b<0||d.scrollLeft===f&&b>0))return!0}return!1}function h(h){var j=d(h),k=j[0],l=j[1];e(k,l)||(i=!1,b.settings.useBothWheelAxes?b.scrollbarYActive&&!b.scrollbarXActive?(l?g(a,"top",a.scrollTop-l*b.settings.wheelSpeed):g(a,"top",a.scrollTop+k*b.settings.wheelSpeed),i=!0):b.scrollbarXActive&&!b.scrollbarYActive&&(k?g(a,"left",a.scrollLeft+k*b.settings.wheelSpeed):g(a,"left",a.scrollLeft-l*b.settings.wheelSpeed),i=!0):(g(a,"top",a.scrollTop-l*b.settings.wheelSpeed),g(a,"left",a.scrollLeft+k*b.settings.wheelSpeed)),f(a),(i=i||c(k,l))&&(h.stopPropagation(),h.preventDefault()))}var i=!1;void 0!==window.onwheel?b.event.bind(a,"wheel",h):void 0!==window.onmousewheel&&b.event.bind(a,"mousewheel",h)}var e=a("../instances"),f=a("../update-geometry"),g=a("../update-scroll");b.exports=function(a){d(a,e.get(a))}},{"../instances":18,"../update-geometry":19,"../update-scroll":20}],14:[function(a,b,c){"use strict";function d(a,b){b.event.bind(a,"scroll",function(){f(a)})}var e=a("../instances"),f=a("../update-geometry");b.exports=function(a){d(a,e.get(a))}},{"../instances":18,"../update-geometry":19}],15:[function(a,b,c){"use strict";function d(a,b){function c(){var a=window.getSelection?window.getSelection():document.getSelection?document.getSelection():"";return 0===a.toString().length?null:a.getRangeAt(0).commonAncestorContainer}function d(){j||(j=setInterval(function(){return f.get(a)?(h(a,"top",a.scrollTop+k.top),h(a,"left",a.scrollLeft+k.left),void g(a)):void clearInterval(j)},50))}function i(){j&&(clearInterval(j),j=null),e.stopScrolling(a)}var j=null,k={top:0,left:0},l=!1;b.event.bind(b.ownerDocument,"selectionchange",function(){a.contains(c())?l=!0:(l=!1,i())}),b.event.bind(window,"mouseup",function(){l&&(l=!1,i())}),b.event.bind(window,"keyup",function(){l&&(l=!1,i())}),b.event.bind(window,"mousemove",function(b){if(l){var c={x:b.pageX,y:b.pageY},f={left:a.offsetLeft,right:a.offsetLeft+a.offsetWidth,top:a.offsetTop,bottom:a.offsetTop+a.offsetHeight};c.x<f.left+3?(k.left=-5,e.startScrolling(a,"x")):c.x>f.right-3?(k.left=5,e.startScrolling(a,"x")):k.left=0,c.y<f.top+3?(f.top+3-c.y<5?k.top=-5:k.top=-20,e.startScrolling(a,"y")):c.y>f.bottom-3?(c.y-f.bottom+3<5?k.top=5:k.top=20,e.startScrolling(a,"y")):k.top=0,0===k.top&&0===k.left?i():d()}})}var e=a("../../lib/helper"),f=a("../instances"),g=a("../update-geometry"),h=a("../update-scroll");b.exports=function(a){d(a,f.get(a))}},{"../../lib/helper":6,"../instances":18,"../update-geometry":19,"../update-scroll":20}],16:[function(a,b,c){"use strict";function d(a,b,c,d){function e(c,d){var e=a.scrollTop,f=a.scrollLeft,g=Math.abs(c),h=Math.abs(d);if(h>g){if(d<0&&e===b.contentHeight-b.containerHeight||d>0&&0===e)return!b.settings.swipePropagation}else if(g>h&&(c<0&&f===b.contentWidth-b.containerWidth||c>0&&0===f))return!b.settings.swipePropagation;return!0}function i(b,c){h(a,"top",a.scrollTop-c),h(a,"left",a.scrollLeft-b),g(a)}function j(){u=!0}function k(){u=!1}function l(a){return a.targetTouches?a.targetTouches[0]:a}function m(a){return!(!a.targetTouches||1!==a.targetTouches.length)||!(!a.pointerType||"mouse"===a.pointerType||a.pointerType===a.MSPOINTER_TYPE_MOUSE)}function n(a){if(m(a)){v=!0;var b=l(a);q.pageX=b.pageX,q.pageY=b.pageY,r=(new Date).getTime(),null!==t&&clearInterval(t),a.stopPropagation()}}function o(a){if(!v&&b.settings.swipePropagation&&n(a),!u&&v&&m(a)){var c=l(a),d={pageX:c.pageX,pageY:c.pageY},f=d.pageX-q.pageX,g=d.pageY-q.pageY;i(f,g),q=d;var h=(new Date).getTime(),j=h-r;j>0&&(s.x=f/j,s.y=g/j,r=h),e(f,g)&&(a.stopPropagation(),a.preventDefault())}}function p(){!u&&v&&(v=!1,clearInterval(t),t=setInterval(function(){return f.get(a)&&(s.x||s.y)?Math.abs(s.x)<.01&&Math.abs(s.y)<.01?void clearInterval(t):(i(30*s.x,30*s.y),s.x*=.8,void(s.y*=.8)):void clearInterval(t)},10))}var q={},r=0,s={},t=null,u=!1,v=!1;c?(b.event.bind(window,"touchstart",j),b.event.bind(window,"touchend",k),b.event.bind(a,"touchstart",n),b.event.bind(a,"touchmove",o),b.event.bind(a,"touchend",p)):d&&(window.PointerEvent?(b.event.bind(window,"pointerdown",j),b.event.bind(window,"pointerup",k),b.event.bind(a,"pointerdown",n),b.event.bind(a,"pointermove",o),b.event.bind(a,"pointerup",p)):window.MSPointerEvent&&(b.event.bind(window,"MSPointerDown",j),b.event.bind(window,"MSPointerUp",k),b.event.bind(a,"MSPointerDown",n),b.event.bind(a,"MSPointerMove",o),b.event.bind(a,"MSPointerUp",p)))}var e=a("../../lib/helper"),f=a("../instances"),g=a("../update-geometry"),h=a("../update-scroll");b.exports=function(a){if(e.env.supportsTouch||e.env.supportsIePointer){d(a,f.get(a),e.env.supportsTouch,e.env.supportsIePointer)}}},{"../../lib/helper":6,"../instances":18,"../update-geometry":19,"../update-scroll":20}],17:[function(a,b,c){"use strict";var d=a("../lib/helper"),e=a("../lib/class"),f=a("./instances"),g=a("./update-geometry"),h={"click-rail":a("./handler/click-rail"),"drag-scrollbar":a("./handler/drag-scrollbar"),keyboard:a("./handler/keyboard"),wheel:a("./handler/mouse-wheel"),touch:a("./handler/touch"),selection:a("./handler/selection")},i=a("./handler/native-scroll");b.exports=function(a,b){b="object"==typeof b?b:{},e.add(a,"ps-container");var c=f.add(a);c.settings=d.extend(c.settings,b),e.add(a,"ps-theme-"+c.settings.theme),c.settings.handlers.forEach(function(b){h[b](a)}),i(a),g(a)}},{"../lib/class":2,"../lib/helper":6,"./handler/click-rail":10,"./handler/drag-scrollbar":11,"./handler/keyboard":12,"./handler/mouse-wheel":13,"./handler/native-scroll":14,"./handler/selection":15,"./handler/touch":16,"./instances":18,"./update-geometry":19}],18:[function(a,b,c){"use strict";function d(a){function b(){i.add(a,"ps-focus")}function c(){i.remove(a,"ps-focus")}var d=this;d.settings=h.clone(j),d.containerWidth=null,d.containerHeight=null,d.contentWidth=null,d.contentHeight=null,d.isRtl="rtl"===k.css(a,"direction"),d.isNegativeScroll=function(){var b=a.scrollLeft,c=null;return a.scrollLeft=-1,c=a.scrollLeft<0,a.scrollLeft=b,c}(),d.negativeScrollAdjustment=d.isNegativeScroll?a.scrollWidth-a.clientWidth:0,d.event=new l,d.ownerDocument=a.ownerDocument||document,d.scrollbarXRail=k.appendTo(k.e("div","ps-scrollbar-x-rail"),a),d.scrollbarX=k.appendTo(k.e("div","ps-scrollbar-x"),d.scrollbarXRail),d.scrollbarX.setAttribute("tabindex",0),d.event.bind(d.scrollbarX,"focus",b),d.event.bind(d.scrollbarX,"blur",c),d.scrollbarXActive=null,d.scrollbarXWidth=null,d.scrollbarXLeft=null,d.scrollbarXBottom=h.toInt(k.css(d.scrollbarXRail,"bottom")),d.isScrollbarXUsingBottom=d.scrollbarXBottom===d.scrollbarXBottom,d.scrollbarXTop=d.isScrollbarXUsingBottom?null:h.toInt(k.css(d.scrollbarXRail,"top")),d.railBorderXWidth=h.toInt(k.css(d.scrollbarXRail,"borderLeftWidth"))+h.toInt(k.css(d.scrollbarXRail,"borderRightWidth")),k.css(d.scrollbarXRail,"display","block"),d.railXMarginWidth=h.toInt(k.css(d.scrollbarXRail,"marginLeft"))+h.toInt(k.css(d.scrollbarXRail,"marginRight")),k.css(d.scrollbarXRail,"display",""),d.railXWidth=null,d.railXRatio=null,d.scrollbarYRail=k.appendTo(k.e("div","ps-scrollbar-y-rail"),a),d.scrollbarY=k.appendTo(k.e("div","ps-scrollbar-y"),d.scrollbarYRail),d.scrollbarY.setAttribute("tabindex",0),d.event.bind(d.scrollbarY,"focus",b),d.event.bind(d.scrollbarY,"blur",c),d.scrollbarYActive=null,d.scrollbarYHeight=null,d.scrollbarYTop=null,d.scrollbarYRight=h.toInt(k.css(d.scrollbarYRail,"right")),d.isScrollbarYUsingRight=d.scrollbarYRight===d.scrollbarYRight,d.scrollbarYLeft=d.isScrollbarYUsingRight?null:h.toInt(k.css(d.scrollbarYRail,"left")),d.scrollbarYOuterWidth=d.isRtl?h.outerWidth(d.scrollbarY):null,d.railBorderYWidth=h.toInt(k.css(d.scrollbarYRail,"borderTopWidth"))+h.toInt(k.css(d.scrollbarYRail,"borderBottomWidth")),k.css(d.scrollbarYRail,"display","block"),d.railYMarginHeight=h.toInt(k.css(d.scrollbarYRail,"marginTop"))+h.toInt(k.css(d.scrollbarYRail,"marginBottom")),k.css(d.scrollbarYRail,"display",""),d.railYHeight=null,d.railYRatio=null}function e(a){return a.getAttribute("data-ps-id")}function f(a,b){a.setAttribute("data-ps-id",b)}function g(a){a.removeAttribute("data-ps-id")}var h=a("../lib/helper"),i=a("../lib/class"),j=a("./default-setting"),k=a("../lib/dom"),l=a("../lib/event-manager"),m=a("../lib/guid"),n={};c.add=function(a){var b=m();return f(a,b),n[b]=new d(a),n[b]},c.remove=function(a){delete n[e(a)],g(a)},c.get=function(a){return n[e(a)]}},{"../lib/class":2,"../lib/dom":3,"../lib/event-manager":4,"../lib/guid":5,"../lib/helper":6,"./default-setting":8}],19:[function(a,b,c){"use strict";function d(a,b){return a.settings.minScrollbarLength&&(b=Math.max(b,a.settings.minScrollbarLength)),a.settings.maxScrollbarLength&&(b=Math.min(b,a.settings.maxScrollbarLength)),b}function e(a,b){var c={width:b.railXWidth};b.isRtl?c.left=b.negativeScrollAdjustment+a.scrollLeft+b.containerWidth-b.contentWidth:c.left=a.scrollLeft,b.isScrollbarXUsingBottom?c.bottom=b.scrollbarXBottom-a.scrollTop:c.top=b.scrollbarXTop+a.scrollTop,h.css(b.scrollbarXRail,c);var d={top:a.scrollTop,height:b.railYHeight};b.isScrollbarYUsingRight?b.isRtl?d.right=b.contentWidth-(b.negativeScrollAdjustment+a.scrollLeft)-b.scrollbarYRight-b.scrollbarYOuterWidth:d.right=b.scrollbarYRight-a.scrollLeft:b.isRtl?d.left=b.negativeScrollAdjustment+a.scrollLeft+2*b.containerWidth-b.contentWidth-b.scrollbarYLeft-b.scrollbarYOuterWidth:d.left=b.scrollbarYLeft+a.scrollLeft,h.css(b.scrollbarYRail,d),h.css(b.scrollbarX,{left:b.scrollbarXLeft,width:b.scrollbarXWidth-b.railBorderXWidth}),h.css(b.scrollbarY,{top:b.scrollbarYTop,height:b.scrollbarYHeight-b.railBorderYWidth})}var f=a("../lib/helper"),g=a("../lib/class"),h=a("../lib/dom"),i=a("./instances"),j=a("./update-scroll");b.exports=function(a){var b=i.get(a);b.containerWidth=a.clientWidth,b.containerHeight=a.clientHeight,b.contentWidth=a.scrollWidth,b.contentHeight=a.scrollHeight;var c;a.contains(b.scrollbarXRail)||(c=h.queryChildren(a,".ps-scrollbar-x-rail"),c.length>0&&c.forEach(function(a){h.remove(a)}),h.appendTo(b.scrollbarXRail,a)),a.contains(b.scrollbarYRail)||(c=h.queryChildren(a,".ps-scrollbar-y-rail"),c.length>0&&c.forEach(function(a){h.remove(a)}),h.appendTo(b.scrollbarYRail,a)),!b.settings.suppressScrollX&&b.containerWidth+b.settings.scrollXMarginOffset<b.contentWidth?(b.scrollbarXActive=!0,b.railXWidth=b.containerWidth-b.railXMarginWidth,b.railXRatio=b.containerWidth/b.railXWidth,b.scrollbarXWidth=d(b,f.toInt(b.railXWidth*b.containerWidth/b.contentWidth)),b.scrollbarXLeft=f.toInt((b.negativeScrollAdjustment+a.scrollLeft)*(b.railXWidth-b.scrollbarXWidth)/(b.contentWidth-b.containerWidth))):b.scrollbarXActive=!1,!b.settings.suppressScrollY&&b.containerHeight+b.settings.scrollYMarginOffset<b.contentHeight?(b.scrollbarYActive=!0,b.railYHeight=b.containerHeight-b.railYMarginHeight,b.railYRatio=b.containerHeight/b.railYHeight,b.scrollbarYHeight=d(b,f.toInt(b.railYHeight*b.containerHeight/b.contentHeight)),b.scrollbarYTop=f.toInt(a.scrollTop*(b.railYHeight-b.scrollbarYHeight)/(b.contentHeight-b.containerHeight))):b.scrollbarYActive=!1,b.scrollbarXLeft>=b.railXWidth-b.scrollbarXWidth&&(b.scrollbarXLeft=b.railXWidth-b.scrollbarXWidth),b.scrollbarYTop>=b.railYHeight-b.scrollbarYHeight&&(b.scrollbarYTop=b.railYHeight-b.scrollbarYHeight),e(a,b),b.scrollbarXActive?g.add(a,"ps-active-x"):(g.remove(a,"ps-active-x"),b.scrollbarXWidth=0,b.scrollbarXLeft=0,j(a,"left",0)),b.scrollbarYActive?g.add(a,"ps-active-y"):(g.remove(a,"ps-active-y"),b.scrollbarYHeight=0,b.scrollbarYTop=0,j(a,"top",0))}},{"../lib/class":2,"../lib/dom":3,"../lib/helper":6,"./instances":18,"./update-scroll":20}],20:[function(a,b,c){"use strict";var d,e,f=a("./instances"),g=function(a){var b=document.createEvent("Event");return b.initEvent(a,!0,!0),b};b.exports=function(a,b,c){if(void 0===a)throw"You must provide an element to the update-scroll function";if(void 0===b)throw"You must provide an axis to the update-scroll function";if(void 0===c)throw"You must provide a value to the update-scroll function";"top"===b&&c<=0&&(a.scrollTop=c=0,a.dispatchEvent(g("ps-y-reach-start"))),"left"===b&&c<=0&&(a.scrollLeft=c=0,a.dispatchEvent(g("ps-x-reach-start")));var h=f.get(a);"top"===b&&c>=h.contentHeight-h.containerHeight&&(c=h.contentHeight-h.containerHeight,c-a.scrollTop<=1?c=a.scrollTop:a.scrollTop=c,a.dispatchEvent(g("ps-y-reach-end"))),"left"===b&&c>=h.contentWidth-h.containerWidth&&(c=h.contentWidth-h.containerWidth,c-a.scrollLeft<=1?c=a.scrollLeft:a.scrollLeft=c,a.dispatchEvent(g("ps-x-reach-end"))),d||(d=a.scrollTop),e||(e=a.scrollLeft),"top"===b&&c<d&&a.dispatchEvent(g("ps-scroll-up")),"top"===b&&c>d&&a.dispatchEvent(g("ps-scroll-down")),"left"===b&&c<e&&a.dispatchEvent(g("ps-scroll-left")),"left"===b&&c>e&&a.dispatchEvent(g("ps-scroll-right")),"top"===b&&(a.scrollTop=d=c,a.dispatchEvent(g("ps-scroll-y"))),"left"===b&&(a.scrollLeft=e=c,a.dispatchEvent(g("ps-scroll-x")))}},{"./instances":18}],21:[function(a,b,c){"use strict";var d=a("../lib/helper"),e=a("../lib/dom"),f=a("./instances"),g=a("./update-geometry"),h=a("./update-scroll");b.exports=function(a){var b=f.get(a);b&&(b.negativeScrollAdjustment=b.isNegativeScroll?a.scrollWidth-a.clientWidth:0,e.css(b.scrollbarXRail,"display","block"),e.css(b.scrollbarYRail,"display","block"),b.railXMarginWidth=d.toInt(e.css(b.scrollbarXRail,"marginLeft"))+d.toInt(e.css(b.scrollbarXRail,"marginRight")),b.railYMarginHeight=d.toInt(e.css(b.scrollbarYRail,"marginTop"))+d.toInt(e.css(b.scrollbarYRail,"marginBottom")),e.css(b.scrollbarXRail,"display","none"),e.css(b.scrollbarYRail,"display","none"),g(a),h(a,"top",a.scrollTop),h(a,"left",a.scrollLeft),e.css(b.scrollbarXRail,"display",""),e.css(b.scrollbarYRail,"display",""))}},{"../lib/dom":3,"../lib/helper":6,"./instances":18,"./update-geometry":19,"./update-scroll":20}]},{},[1]); 



// Check if an element has a specific data attribute
//
jQuery.fn.hasDataAttr = function(name) {
  return $(this)[0].hasAttribute('data-'+ name);
};



// Get data attribute. If element doesn't have the attribute, return default value
//
jQuery.fn.dataAttr = function(name, def) {
  return $(this)[0].getAttribute('data-'+ name) || def;
};



// Return outerHTML (inclusing the element) code
//
jQuery.fn.outerHTML = function() {
  var html = '';
  this.each(function(){
    html += $(this).prop("outerHTML");
  })
  return html;
};


// Return HTML code of all the selected elements
//
jQuery.fn.fullHTML = function() {
  var html = '';
  $(this).each(function(){
    html += $(this).outerHTML();
  });
  return html;
};

// Instance search
//
// $.expr[':'] -> $.expr.pseudos
jQuery.expr[':'].search = function(a, i, m) {
  return $(a).html().toUpperCase().indexOf(m[3].toUpperCase()) >= 0;
};


// Scroll to end
//
jQuery.fn.scrollToEnd = function() {
  $(this).scrollTop( $(this).prop("scrollHeight") );
  return this;
};

'use strict';



// =====================
// App
// =====================
//
+function($, window){
  var app = {
    name:       'TheAdmin',
    version:    '1.0.0',
    corejs:     $('script[src*="core.min.js"]').attr('src'),
  };


  // app.dir = {
  //   home:   app.corejs.replace('assets/js/core.min.js', ''),
  //   assets: app.corejs.replace('js/core.min.js', ''),
  //   vendor: app.corejs.replace('js/core.min.js', '/')
  // }


  // Change app.dir values if user assigned another url
  //
  var assets_dir_el = $('[data-assets-url]');
  if ( assets_dir_el.length ) {
    var assets_dir = assets_dir_el.data('assets-url');
    if ( '/' !== assets_dir.slice(-1) ) {
      assets_dir += '/js';
    }

    app.dir.assets = assets_dir;
    app.dir.vendor = assets_dir + '/js';
  }



  app.defaults = {

    provide: null,
    googleApiKey: null,
    googleAnalyticsKey: null,
    smoothScroll: false,
    saveState: false,

    // Toast
    //
    toast: {
      duration:    4000,
      actionTitle: '',
      actionUrl:   '',
      actionColor: 'warning',
    },




    // Modaler
    //
    modaler: {
      url: '',
      isModal: false,
      html: '',
      target: '',
      type: '',
      size: '',
      title: '',
      backdrop: true,
      headerVisible: true,
      footerVisible: true,
      confirmVisible: true,
      confirmText: 'Ok',
      confirmClass: 'btn btn-w-sm btn-flat btn-primary',
      cancelVisible: false,
      cancelText: 'Cancel',
      cancelClass: 'btn btn-w-sm btn-flat btn-secondary',
      bodyExtraClass: '',
      spinner: '<div class="h-200 center-vh"><svg class="spinner-circle-material-svg" viewBox="0 0 50 50"><circle class="circle" cx="25" cy="25" r="20"></svg></div>',

      autoDestroy: true,

      // Events
      onShow: null,
      onShown: null,
      onHide: null,
      onHidden: null,
      onConfirm: null,
      onCancel: null,

      // Private options
      modalId: null,
    },




    // Google map
    //
    googleMap: {
      lat: '',
      lng: '',
      zoom: 13,
      markerLat: '',
      markerLng: '',
      markerIcon: '',
      style: ''
    }



  };




  // Breakpoint values
  //
  app.breakpoint = {
    xs: 576,
    sm: 768,
    md: 992,
    lg: 1200
  };




  // Application colors
  //
  app.colors = {
    primary:       "#33cabb",
    secondary:     "#e4eaec",
    success:       "#46be8a",
    info:          "#48b0f7",
    warning:       "#f2a654",
    danger:        "#f96868",
    bg:            "#f3f5f6",
    text:          "#616a78",
    textSecondary: "#929daf",
  }

  // Fonts
  //
  app.font = {
    body:  'Roboto, sans-serif',
    title: 'Roboto, sans-serif',
  }

  // Local variables
  //
  var readyCallbacks = [];


  app.getReadyCallbacksString = function() {
    return readyCallbacks.toString();
  }


  app.ready = function(callback) {
    readyCallbacks.push(callback);
  }

  var count = 0;

  app.isReady = function() {
    count++;
    if (count != 2) {
      return;
    }

    $(function(){

      // Init plugins
      provider.callCallbacks();

      // Run ready callbacks
      for (var i = 0; i < readyCallbacks.length; i++) {

        try {
          readyCallbacks[i]();
        }
        catch(e){
          console.error(e);
        }
      }
      readyCallbacks = [];


      // Preloader
      var preloader = $('.preloader');
      if ( preloader.length ) {
        var speed = preloader.dataAttr('hide-spped', 600);
        preloader.fadeOut(speed);
      }

    });
  };



  app.provide = function(vendors) {
    if ( Array.isArray(vendors) ) {
      var len = vendors.length;
      for (var i = 0; i < len; i++) {
        provider.inject(vendors[i]);
      }
    }
    else {
      provider.inject(vendors);
    }
  };




  app.init = function() {

    provider.init();

    app.initCorePlugins();
    app.initThePlugins();

  };




  // Call a function
  //
  app.call = function(functionName /*, args */) {
    if ( functionName == '' || functionName == 'provider.undefined' ) {
      console.log('UNDEFINED FUNC');
      return;
    }

    var args = Array.prototype.slice.call(arguments, 1);
    var context = window;
    var namespaces = functionName.split(".");
    var func = namespaces.pop();
    for (var i = 0; i < namespaces.length; i++) {
      context = context[namespaces[i]];
    }

    try {
      return context[func].apply(context, args);
    }
    catch (e) {
      console.error(e);
    }


  };




  // Load a JS file
  //
  app.loadScript = function (url, callback) {
    $.getScript(url, callback);
  };




  // Load a CSS file and insert ot after core.css.min
  //
  app.loadStyle = function(url, base) {
    if ( url == '' ) {
      return;
    }

    if ( base === undefined ) {
      base = '';
    }

    if ( Array.isArray(url) ) {
      for (var i = 0; i < url.length; i++) {
        $('head link:first').after( $('<link href="'+ base + url[i] +'" rel="stylesheet">') );
      }
    }
    else {
      $('head link:first').after( $('<link href="'+ base + url +'" rel="stylesheet">') );
    }
  };




  app.key = function(key, fn) {
    app.unkey(key);
    $(document).on('keydown.'+ app._normalizeKey(key), null, key, fn);
  }


  app.unkey = function(key) {
    $(document).off('keydown.'+ app._normalizeKey(key));
  }


  app._normalizeKey = function(key) {
    return key.replace('+', '_');
  }



  // Get target of an action from element.
  //
  // It can be 'data-target' or 'href' attribute.
  // We support 'next' and 'prev' values to target next or previous element. In this case, we return jQuery element.
  //
  app.getTarget = function(e) {
    var target;
    if ( e.hasDataAttr('target') ) {
      target = e.data('target');
    }
    else {
      target = e.attr('href');
    }

    if ( target == 'next' ) {
      target = $(e).next();
    }
    else if ( target == 'prev' ) {
      target = $(e).prev();
    }

    if ( target == undefined ) {
      return false;
    }

    return target;
  };





  // Get URL of an action from element.
  //
  // It can be 'data-url' or 'href' attribute.
  //
  app.getURL = function(e) {
    var url;
    if ( e.hasDataAttr('url') ) {
      url = e.data('url');
    }
    else {
      url = e.attr('href');
    }

    return url;
  };



  // Config application
  //
  app.config = function(options) {

    // Rteurn config value
    if ( typeof options === 'string' ) {
      return app.defaults[options];
    }


    // Save configs
    $.extend(true, app.defaults, options);


    // Provide required plugins
    //
    if ( app.defaults.provide ) {
      app.provide(app.defaults.provide);
    }

    // Make necessary changes
    //
    if ( app.defaults.smoothscroll ) {
      app.provide('smoothscroll');
    }



    // Google map
    //
    if ( $('[data-provide~="map"]').length && window["google.maps.Map"] === undefined ) {
      $.getScript("https://maps.googleapis.com/maps/api/js?key="+ app.defaults.googleApiKey +"&callback=app.map");
    }


    // Google Analytics
    //
    if ( app.defaults.googleAnalyticsKey ) {
      (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
      (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
      m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
      })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

      ga('create', app.defaults.googleAnalyticsKey, 'auto');
      ga('send', 'pageview');
    }


    // Recover saved states
    //
    if ( app.defaults.saveState ) {
      var states = app.state();
      if ( states['sidebar.folded'] ) {
        sidebar.fold();
      }

      if ( states['topbar.fixed'] ) {
        topbar.fix();
      }
    }
  }


  // Register shortcuts
  //
  app.shortcut = function(keys) {
    $.each( keys, function(key, fn) {
      app.key(key, fn);
    })
  }



  // Convert data-attributes options to Javascript object
  //
  app.getDataOptions = function(el, castList) {
    var options = {};

    $.each( $(el).data(), function(key, value){

      key = app.dataToOption(key);

      // Escape data-provide
      if ( key == 'provide' ) {
        return;
      }

      if ( castList != undefined ) {
        var type = castList[key];
        switch (type) {
          case 'bool':
            value = Boolean(value);
            break;

          case 'num':
            value = Number(value);
            break;

          case 'array':
            value = value.split(',');
            break;

          default:

        }
      }

      options[key] = value;
    });

    return options;
  }



  // Save app state
  //
  app.state = function(key, value) {
    if ( localStorage.theadmin === undefined ) {
      localStorage.theadmin = '{}';
    }

    var states = JSON.parse(localStorage.theadmin);
    if (arguments.length == 0) {
      return states;
    }
    else if (arguments.length == 1) {
      return states[key];
    }
    else if (arguments.length == 2 && app.defaults.saveState) {
      states[key] = value;
      localStorage.theadmin = JSON.stringify(states);
    }
  }

  app.toggleState = function(key) {
    if ( app.defaults.saveState ) {
      var states = app.state();
      states[key] = !states[key];
      localStorage.theadmin = JSON.stringify(states);
    }
  }

  app.state.remove = function(key) {
    localStorage.removeItem(key);
  }

  app.state.clear = function() {
    localStorage.clear();
  }


  // Generate an almost unique ID
  //
  app.guid = function(len) {
    if ( len == undefined) {
      len = 5;
    }
    return Math.random().toString(36).replace(/[^a-z]+/g, '').substr(0, len);
  }



  // Convert fooBarBaz to foo-bar-baz
  //
  app.optionToData = function(name) {
    return name.replace(/([A-Z])/g, "-$1").toLowerCase();
  }


  // Convert foo-bar-baz to fooBarBaz
  //
  app.dataToOption = function(name) {
    return name.replace(/-([a-z])/g, function(x){return x[1].toUpperCase();});
  }


  // Escape HTML strings
  //
  app.htmlEscape = function(html) {
    var escapeMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '`': '&#x60;'
    };
    var source = '(?:' + Object.keys(escapeMap).join('|') + ')',
        testRegexp = new RegExp(source),
        replaceRegexp = new RegExp(source, 'g'),
        string = html == null ? '' : '' + html;
    return testRegexp.test(string) ? string.replace(replaceRegexp, function (match) {
      return escapeMap[match];
    }) : string;
  }



  window.app = app;
}(jQuery, window);



// =====================
// provider
// =====================
//
+function($, window){

  var provider = {};
  provider.callbacks = [];

  var msobservers = [];
  var loaded = [];
  var firstLoad = true;
  var observer;

  var MsObserver = function(selector, callback) {
    this.selector = selector;
    this.callback = callback;
  }



  provider.init = function() {

    $LAB.setGlobalDefaults({
      BasePath: app.dir.vendor,
      AlwaysPreserveOrder: true,
      AllowDuplicates: false,
      //Debug: true
    });

    provider.inject();
    provider.observeDOM();
  };




  provider.observeDOM = function() {
    app.ready(function(){
      observer = new MutationObserver(function(mutations) {
        provider.inject();
        for (var i = 0; i < msobservers.length; i++) {
          $(msobservers[i].selector).each(msobservers[i].callback);
        }

      });

      observer.observe(document.body, {childList: true, subtree: true, attributes: false});
    });
  }



  // All of the plugins should initialize using this function
  //
  provider.provide = function(selector, init_callback, isRawSelector) {

    if ( ! isRawSelector === true ) {
      selector = provider.getSelector(provider.list[selector].selector);
    }

    // Call once per element
    var seen = [];
    var callbackOnce = function() {
      // Do not run script if it's provided from a <script> or has data-init="false"
      if ( $(this).is('script') || $(this).data('init') == false ) {
        return;
      }

      if (seen.indexOf(this) == -1) {
        seen.push(this);
        $(this).each(init_callback);
      }
    }

    $(selector).each(callbackOnce);
    msobservers.push(new MsObserver(selector, callbackOnce));
  };




  provider.inject = function(pluginName) {

    if ( pluginName !== undefined ) {
      var vendor = provider.list[pluginName];


      if ( vendor === undefined ) {
        return;
      }

      // Check if it's already loaded
      if ( loaded.indexOf(pluginName) > -1 ) {
        return;
      }

      // Load css files
      if ( 'css' in vendor ) {
        app.loadStyle(vendor.css, app.dir.vendor);
      }


      // Load js files
      if ( 'js' in vendor ) {
        var js = vendor.js;

        if ( Array.isArray(js) ) {
          for (var i = 0; i < js.length; i++) {
            $LAB.queueScript(js[i]);
          }
        }
        else {
          $LAB.queueScript(js);
        }
      }


      // Queue callbacks
      if ( 'callback' in vendor ) {
        //console.log(vendor.callback);
        $LAB.queueWait(function() {
          app.call('provider.'+ vendor.callback);
        });

      }


      // Add to loaded list
      loaded.push(pluginName);

      $LAB.runQueue();

      return;
    }





    var localCallbacks = [];

    // Fetch dependencies from DOM
    //
    $.each(provider.list, function(name, vendor) {

      // Check if it's already loaded
      if ( loaded.indexOf(name) > -1 ) {
        return;
      }

      // Check if any element exists for the plugin
      if ( ! $( provider.getSelector(vendor.selector) ).length ) {
        return;
      }


      // Load css files
      if ( 'css' in vendor ) {
        app.loadStyle(vendor.css, app.dir.vendor);
      }


      // Load js files
      if ( 'js' in vendor ) {
        var js = vendor.js;

        if ( Array.isArray(js) ) {
          for (var i = 0; i < js.length; i++) {
            $LAB.queueScript(js[i]);
          }
        }
        else {
          $LAB.queueScript(js);
        }
      }


      // Queue callbacks
      if ( 'callback' in vendor ) {
        localCallbacks.push(vendor.callback);
      }


      // Add to loaded list
      loaded.push(name);

    });



    if (firstLoad) {
      provider.injectExtra();

      $LAB.queueWait(function() {
        provider.callbacks = localCallbacks;
        app.isReady();
      });
      firstLoad = false;
    }
    else {
      $LAB.queueWait(function() {
        for (var i =0; i < localCallbacks.length; i++) {
          app.call('provider.'+ localCallbacks[i]);
        }
      });
    }


    $LAB.runQueue();

  }





  provider.injectExtra = function() {

    // Load Mapael required maps
    //
    $('[data-mapael-map]').each(function(){
      var js = 'mapael/maps/'+ $(this).data('mapael-map') +'.min.js';
      $LAB.queueScript(js);
    });

  }





  // Inject plugins if they called in app.ready()
  //
  provider.injectCalledVendors = function() {
    var callbacksStr = app.getReadyCallbacksString();
    var localCallbacks = [];

    var searchList = {
      typeahead: ').typeahead('
    }


    $.each(searchList, function(name, keyword){
      if ( callbacksStr.indexOf(keyword) == -1 ) {
        return;
      }

      var vendor = provider.list[name];


      // Check if it's already loaded
      if ( loaded.indexOf(name) > -1 ) {
        return;
      }

      // Load css files
      if ( 'css' in vendor ) {
        app.loadStyle(vendor.css, app.dir.vendor);
      }


      // Load js files
      if ( 'js' in vendor ) {
        var js = vendor.js;

        if ( Array.isArray(js) ) {
          for (var i = 0; i < js.length; i++) {
            $LAB.queueScript(js[i]);
          }
        }
        else {
          $LAB.queueScript(js);
        }
      }


      // Queue callbacks
      if ( 'callback' in vendor ) {
        localCallbacks.push(vendor.callback);
      }


      // Add to loaded list
      loaded.push(name);

    });



    $LAB.queueWait(function() {
      for (var i =0; i < localCallbacks.length; i++) {
        app.call('provider.'+ localCallbacks[i]);
      }
    });

    $LAB.runQueue();

  }




  provider.callCallbacks = function(list) {
    for (var i =0; i < provider.callbacks.length; i++) {
      app.call('provider.'+ provider.callbacks[i]);
    }
    provider.callbacks = [];
  }





  provider.getSelector = function(str) {
    var selector = '[data-provide~="'+ str +'"]';
    if ( str.indexOf('$ ') == 0 ) {
      selector = str.substr(2);
    }
    return selector;
  }



  window.provider = provider;
}(jQuery, window);



// =====================
// provider list
// =====================
//
+function($){


  //
  //
  provider.list = {

    // ======================================================================
    // Chart
    //
    easypie: {
      selector: 'easypie',
      callback: 'initEasyPieChart',
      css:      '',
      js:       'easypiechart/jquery.easypiechart.min.js',
    },


    peity: {
      selector: 'peity',
      callback: 'initPeity',
      css:      '',
      js:       'jquery.peity/jquery.peity.min.js',
    },


    sparkline: {
      selector: 'sparkline',
      callback: 'initSparkline',
      css:      '',
      js:       'sparkline/sparkline.min.js',
    },


    chartjs: {
      selector: 'chartjs',
      callback: 'initChartjs',
      css:      '',
      js:       [
                  'chartjs/Chart.min.js',
                  'moment/moment.min.js',
                ]
    },


    morris: {
      selector: 'morris',
      callback: 'initMorris',
      css:      'morris/morris.css',
      js:       [
                  'raphael/raphael.min.js',
                  'morris/morris.min.js',
                ]
    },






    // ======================================================================
    // Code
    //
    prism: {
      selector: '$ code[class*="language-"]',
      callback: 'initPrism',
      css:      'prism/prism.css',
      js:       [
                  'prism/prism.js',
                  'clipboard/clipboard.min.js'
                ]
    },



    clipboard: {
      selector: '$ [data-clipboard-text]',
      callback: 'initClipboard',
      js:       'clipboard/clipboard.min.js'
    },




    // ======================================================================
    // Editor
    //
    summernote: {
      selector: 'summernote',
      callback: 'initSummernote',
      css:      'summernote/summernote.css',
      js:       'summernote/summernote.min.js',
    },




    quill: {
      selector: 'quill',
      callback: 'initQuill',
      css:      [
                  //'highlight/styles/monokai-sublime.css',
                  'quill/quill.bubble.css',
                  'quill/quill.snow.css',
                ],
      js:       [
                  //'highlight/highlight.pack.js',
                  'quill/quill.min.js',
                ]
    },




    // ======================================================================
    // Emoji
    //
    emoji: {
      selector: 'emoji',
      callback: 'initEmojione',
      css:      '',
      js:       'emojione/emojione.min.js',
    },





    // ======================================================================
    // Form
    //
    selectpicker: {
      selector: 'selectpicker',
      callback: 'initSelectpicker',
      css:      'bootstrap-select/css/bootstrap-select.min.css',
      js:       'bootstrap-select/js/bootstrap-select.min.js',
    },


    datepicker: {
      selector: 'datepicker',
      callback: 'initDatepicker',
      css:      'bootstrap-datepicker/css/bootstrap-datepicker3.min.css',
      js:       'bootstrap-datepicker/js/bootstrap-datepicker.min.js',
    },


    timepicker: {
      selector: 'timepicker',
      //callback: '',
      css:      'bootstrap-timepicker/bootstrap-timepicker.min.css',
      js:       'bootstrap-timepicker/bootstrap-timepicker.min.js',
    },


    colorpicker: {
      selector: 'colorpicker',
      callback: 'initMinicolor',
      css:      'jquery-minicolors/jquery.minicolors.css',
      js:       'jquery-minicolors/jquery.minicolors.min.js',
    },


    clockpicker: {
      selector: 'clockpicker',
      callback: 'initClockpicker',
      css:      'bootstrap-clockpicker/bootstrap-clockpicker.min.css',
      js:       'bootstrap-clockpicker/bootstrap-clockpicker.min.js',
    },


    maxlength: {
      selector: 'maxlength',
      callback: 'initMaxlength',
      css:      '',
      js:       'bootstrap-maxlength/bootstrap-maxlength.min.js',
    },


    pwstrength: {
      selector: 'pwstrength',
      callback: 'initPwStrength',
      css:      '',
      js:       'bootstrap-pwstrength/pwstrength-bootstrap.min.js',
    },


    tagsinput: {
      selector: 'tagsinput',
      callback: 'initTagsinput',
      css:      'bootstrap-tagsinput/bootstrap-tagsinput.css',
      js:       'bootstrap-tagsinput/bootstrap-tagsinput.min.js',
    },


    knob: {
      selector: 'knob',
      callback: 'initKnob',
      css:      '',
      js:       'knob/jquery.knob.min.js',
    },


    slider: {
      selector: 'slider',
      callback: 'initNouislider',
      css:      'nouislider/nouislider.min.css',
      js:       'nouislider/nouislider.min.js',
    },


    switchery: {
      selector: 'switchery',
      callback: 'initSwitchery',
      css:      'switchery/switchery.min.css',
      js:       'switchery/switchery.min.js',
    },


    formatter: {
      selector: '$ [data-format]',
      callback: 'initFormatter',
      css:      '',
      js:       'formatter/jquery.formatter.min.js',
    },


    // New version upon finishing alpha releases of Bootstrap
    validation: {
      selector: 'validation',
      callback: 'initValidation',
      css:      '',
      js:       'bootstrap-validator/validator-bs4.min.js',
    },


    wizard: {
      selector: 'wizard',
      callback: 'initWizard',
      css:      '',
      js:       'bootstrap-wizard/bootstrap-wizard.min.js',
    },


    typeahead: {
      selector: 'typeahead',
      js:       [
                  'typeahead/bloodhound.min.js',
                  'typeahead/typeahead.jquery.min.js'
                ],
    },


    bloodhound: {
      selector: 'bloodhound',
      js:       'typeahead/bloodhound.min.js',
    },




    // ======================================================================
    // Icon
    //
    iconMaterial: {
      selector: '$ .material-icons',
      css:      'material-icons/css/material-icons.css',
    },


    icon7Stroke: {
      selector: '$ [class*="pe-7s-"]',
      css:      [
                  'pe-icon-7-stroke/css/pe-icon-7-stroke.min.css',
                  'pe-icon-7-stroke/css/helper.min.css'
                ]
    },


    iconIon: {
      selector: '$ [class*="ion-"]',
      css:      'ionicons/css/ionicons.min.css',
    },


    iconI8: {
      selector: '$ [data-i8-icon]',
      callback: 'initI8icons',
      css:      '',
      js:       'i8-icon/jquery-i8-icon.min.js',
    },





    // ======================================================================
    // Map
    //
    map: {
      selector: 'map',
      callback: 'initMap',
      css:      '',
      js:       'https://maps.googleapis.com/maps/api/js?key='+ app.defaults.googleApiKey +'&callback=app.map',
    },


    mapael: {
      selector: 'mapael',
      callback: 'initMapael',
      css:      '',
      js:       [
                  'jquery.mousewheel/jquery.mousewheel.min.js',
                  'raphael/raphael.min.js',
                  'mapael/jquery.mapael.min.js'
                ],
    },






    // ======================================================================
    // Table
    //
    table: {
      selector: 'table',
      callback: 'initBootstrapTable',
      css:      'bootstrap-table/bootstrap-table.min.css',
      js:       [
                  'bootstrap-table/bootstrap-table.min.js',
                  'bootstrap-table/extensions/editable/bootstrap-table-editable.min.js',
                  'bootstrap-table/extensions/export/bootstrap-table-export.min.js',
                  'bootstrap-table/extensions/resizable/bootstrap-table-resizable.min.js',
                  'bootstrap-table/extensions/mobile/bootstrap-table-mobile.min.js',
                  'bootstrap-table/extensions/filter-control/bootstrap-table-filter-control.min.js',
                  'bootstrap-table/extensions/multiple-sort/bootstrap-table-multiple-sort.min.js'
                ]
    },



    jsgrid: {
      selector: 'jsgrid',
      callback: 'initJsGrid',
      css:      [
                  'jsgrid/jsgrid.min.css',
                  'jsgrid/jsgrid-theme.min.css'
                ],
      js:       'jsgrid/jsgrid.min.js'
    },



    datatables: {
      selector: 'datatables',
      callback: 'initDatatables',
      css:      'datatables/css/dataTables.bootstrap4.min.css',
      js:       [
                  'datatables/js/jquery.dataTables.min.js',
                  'datatables/js/dataTables.bootstrap4.min.js',
                ]
    },





    // ======================================================================
    // UI
    //
    sweetalert: {
      selector: 'sweetalert',
      callback: 'initSweetalert2',
      css:      'sweetalert2/sweetalert2.min.css',
      js:       'sweetalert2/sweetalert2.min.js',
    },


    lity: {
      selector: 'lity',
      callback: 'initLity',
      css:      'lity/lity.min.css',
      js:       'lity/lity.min.js',
    },


    sortable: {
      selector: 'sortable',
      callback: 'initSortable',
      css:      '',
      js:       'html5sortable/html.sortable.min.js',
    },


    shepherd: {
      selector: 'shepherd',
      callback: 'initShepherd',
      css:      'shepherd/css/shepherd-theme-arrows-plain-buttons.css',
      js:       [
                  'shepherd/js/tether.js',
                  'shepherd/js/shepherd.min.js',
                ],
    },


    shuffle: {
      selector: 'shuffle',
      callback: 'initShuffle',
      css:      '',
      js:       [
                  'imagesloaded/imagesloaded.pkgd.min.js',
                  'shuffle/shuffle.min.js',
                ]
    },


    photoswipe: {
      selector: 'photoswipe',
      callback: 'initPhotoswipe',
      css:      [
                  'photoswipe/photoswipe.min.css',
                  'photoswipe/default-skin/default-skin.min.css'
                ],
      js:       'photoswipe/jquery.photoswipe-global.js',
    },


    swiper: {
      selector: 'swiper',
      callback: 'initSwiper',
      css:      'swiper/css/swiper.min.css',
      js:       'swiper/js/swiper.min.js',
    },


    fullscreen: {
      selector: 'fullscreen',
      callback: 'initFullscreen',
      js:       'screenfull/screenfull.min.js',
    },


    jqueryui: {
      selector: 'jqueryui',
      //callback: 'initFullscreen',
      js:       'jqueryui/jquery-ui.min.js',
    },




    // ======================================================================
    // Upload
    //
    dropify: {
      selector: 'dropify',
      callback: 'initDropify',
      css:      'dropify/css/dropify.min.css',
      js:       'dropify/js/dropify.min.js',
    },


    dropzone: {
      selector: 'dropzone',
      callback: 'initDropzone',
      css:      'dropzone/min/dropzone.min.css',
      js:       'dropzone/min/dropzone.min.js',
    },



    // ======================================================================
    // Misc
    //
    fullcalendar: {
      selector: 'fullcalendar',
      callback: 'initFullcalendar',
      css:      'fullcalendar/fullcalendar.css',
      js:       [
                  'moment/moment.min.js',
                  'fullcalendar/fullcalendar.js',
                ]
    },



    justified: {
      selector: 'justified-gallery',
      callback: 'initJustifiedGallery',
      css:      'justified-gallery/css/justifiedGallery.min.css',
      js:       'justified-gallery/js/jquery.justifiedGallery.min.js',
    },



    animate: {
      selector: '$ .animated',
      css:      'animate/animate.min.css',
    },



    intercoolerjs: {
      selector: '$ [ic-get-from], [ic-post-to], [ic-put-to], [ic-patch-to], [ic-delete-from], [data-ic-get-from], [data-ic-post-to], [data-ic-put-to], [data-ic-patch-to], [data-ic-delete-from]',
      js:       'intercoolerjs/intercoolerjs.min.js',
    },



    smoothscroll: {
      selector: 'smoothscroll',
      js:       'smoothscroll/smoothscroll.min.js',
    },



    aos: {
      selector: '$ [data-aos]',
      callback: 'initAos',
      css:      'aos/aos.css',
      js:       'aos/aos.js',
    },



    typed: {
      selector: 'typing',
      callback: 'initTyped',
      js:       'typed.js/typed.min.js',
    },





    // ======================================================================
    // Misc
    //


    vuejs: {
      selector: 'vuejs',
      js:       'vuejs/vue.min.js',
    },


    reactjs: {
      selector: 'reactjs',
      js:       [
                  'reactjs/react.min.js',
                  'reactjs/react-dom.min.js',
                ],
    },


  }



}(jQuery);



// =====================
// Chart plugins
// =====================
//
+function($){


  provider.initCharts = function() {

    provider.initPeity();
    provider.initSparkline();
    provider.initEasyPieChart();
    provider.initChartjs();

  };




  // Peity
  //
  provider.initPeity = function() {
    if ( ! $.fn.peity ) {
      return;
    }

    provider.provide('peity', function(){
      var type = $(this).dataAttr('type', '');

      switch(type) {
        case 'pie':
          var options = {
            width: 38,
            height: 38,
            radius: 8,
            fill: app.colors.primary +','+ app.colors.bg,
          }
          options = $.extend(options, app.getDataOptions( $(this) ));

          if ( options.size ) {
            options.width = options.height = options.size;
          }

          options.fill = options.fill.split(',');

          $(this).peity("pie", options);
          break;


        case 'donut':
          var options = {
            width: 38,
            height: 38,
            radius: 8,
            fill: app.colors.primary +','+ app.colors.bg,
          }
          options = $.extend(options, app.getDataOptions( $(this) ));

          if ( options.size ) {
            options.width = options.height = options.size;
          }

          options.fill = options.fill.split(',');

          $(this).peity("donut", options);
          break;


        case 'line':
          var options = {
            height: 38,
            width: 120,
            delimiter: ',',
            min: 0,
            max: null,
            fill: app.colors.bg,
            stroke: app.colors.primary,
            strokeWidth: 1,
          }
          options = $.extend(options, app.getDataOptions( $(this) ));

          $(this).peity("line", options);
          break;


        case 'bar':
          var options = {
            height: 38,
            width: 120,
            delimiter: ',',
            min: 0,
            max: null,
            padding: 0.2,
            fill: app.colors.primary,
          }
          options = $.extend(options, app.getDataOptions( $(this) ));

          options.fill = options.fill.split(',');

          $(this).peity("bar", options);
          break;
      }


    });

  };




  // Easy pie chart
  //
  provider.initEasyPieChart = function() {
    if ( !$.fn.easyPieChart ) {
      return;
    }


    provider.provide('easypie', function(){
      var options = {
        barColor: app.colors.primary,
        trackColor: app.colors.bg,
      };
      options = $.extend(options, app.getDataOptions( $(this) ));

      if ( options.color ) {
        options.barColor = options.color;
        options.trackColor = app.colors.bg;
      }

      $(this).easyPieChart(options);
    });

  };





  // Sparkline
  //
  provider.initSparkline = function() {
    if ( !$.fn.sparkline ) {
      return;
    }


    var defColor = 'rgba(51,202,185,0.5)',
        spotColor = app.colors.primary,
        spotHighlightColor = app.colors.danger,
        negColor = app.colors.danger;

    $.extend($.fn.sparkline.defaults.common, {
      enableTagOptions: true,
      tagOptionsPrefix: 'data-',
      tagValuesAttribute: 'data-values',
      lineColor: defColor,
      fillColor: defColor,
    });


    $.extend($.fn.sparkline.defaults.line, {
      spotColor: spotColor,
      minSpotColor: spotColor,
      maxSpotColor: spotColor,
      highlightSpotColor: spotHighlightColor,
      highlightLineColor: null,
      height: 38,
    });


    $.extend($.fn.sparkline.defaults.bar, {
      barWidth: 7,
      barSpacing: 4,
      barColor: defColor,
      negBarColor: negColor,
      zeroColor: defColor,
      stackedBarColor: [defColor, negColor],
      height: 38,
    });


    $.extend($.fn.sparkline.defaults.tristate, {
      barWidth: 7,
      barSpacing: 4,
      posBarColor: defColor,
      negBarColor: negColor,
      zeroBarColor: '#e3e4e5',
      height: 38,
    });


    $.extend($.fn.sparkline.defaults.discrete, {
      thresholdColor: negColor,
      height: 38,
    });


    $.extend($.fn.sparkline.defaults.pie, {
      sliceColors: [defColor, negColor],
      width: 38,
      height: 38,
    });


    $.extend($.fn.sparkline.defaults.box, {
      boxLineColor: '#e3e4e5',
      boxFillColor: '#f3f5f6',
      whiskerColor: app.colors.primary,
      outlierLineColor: defColor,
      outlierFillColor: defColor,
      medianColor: negColor,
      targetColor: defColor,
    });


    $.extend($.fn.sparkline.defaults.bullet, {
      targetWidth: 2,
      targetColor: negColor,
      performanceColor: defColor,
      rangeColors: ['#f3f5f6', '#ebeced', '#e3e4e5'],
    });



    provider.provide('sparkline', function(){
      var options = {}
      options = $.extend(options, app.getDataOptions( $(this) ));

      $(this).sparkline('html', options);
    });


  };



  // Chart.js
  //
  provider.initChartjs = function() {
    if ( !window['Chart'] != undefined ) {
      return;
    }


    // Globals
    //
    $.extend(Chart.defaults.global, {
      defaultFontColor: app.colors.text,
      defaultFontSize: 13,
      defaultColor: 'rgba(0,0,0,0.05)',
    });


    // Globals
    //
    $.extend(Chart.defaults.scale.gridLines, {
      color: 'rgba(0,0,0,0.05)',
      zeroLineColor: 'rgba(0,0,0,0.15)',
    });



    // Legend labels
    //
    $.extend(Chart.defaults.global.legend.labels, {
      boxWidth: 24,
      padding: 16,
    });


    // Tooltip
    //
    $.extend(Chart.defaults.global.tooltips, {
      backgroundColor: 'rgba(0,0,0,0.7)',
      bodySpacing: 6,
      titleMarginBottom: 8,

      xPadding: 12,
      yPadding: 12,
      caretSize: 8,
      cornerRadius: 2,
    });


    // Arc
    //
    $.extend(Chart.defaults.global.elements.arc, {
      backgroundColor: 'rgba(51,202,185,0.5)',
    });


    // Line
    //
    $.extend(Chart.defaults.global.elements.line, {
      backgroundColor: 'rgba(51,202,185,0.5)',
      borderColor: 'rgba(51,202,185,0.5)',
      borderWidth: 1,
    });


    // Point
    //
    $.extend(Chart.defaults.global.elements.point, {
      backgroundColor: 'rgba(51,202,185,0.5)',
      borderColor: '#fff',
    });


    // Rectangle
    //
    $.extend(Chart.defaults.global.elements.rectangle, {
      backgroundColor: 'rgba(51,202,185,0.5)',
      borderColor: '#fff',
    });


  };



  // Morris
  //
  provider.initMorris = function() {
    if ( !window['Morris'] != undefined ) {
      return;
    }

  };




}(jQuery);



// =====================
// Code plugins
// =====================
//
+function($){


  provider.initCodes = function() {

    provider.initPrism();
    provider.initClipboard();

  };



  provider.initPrism = function() {


    $('pre:not(.no-copy) > code[class*="language-"]').each(function() {
      $(this).before('<button class="btn btn-sm btn-bold btn-secondary clipboard-copy">Copy</button>');
    });

    // Move copy button when the content is scrolling
    $('.clipboard-copy').parent().on('scroll', function(){
      $(this).find('.clipboard-copy').css('transform', 'translate('+ $(this).scrollLeft() +'px, '+ $(this).scrollTop() +'px)');
    });

    if ($('.clipboard-copy').length > 0) {
      var clipboardSnippets = new Clipboard('.clipboard-copy', {
        target: function(trigger) {
          return trigger.nextElementSibling;
        }
      });

      clipboardSnippets.on('success', function(e) {
        e.clearSelection();
        app.toast('Copied.');
      });
    }
  };





  provider.initClipboard = function() {
    new Clipboard('[data-clipboard-text]');

  };




}(jQuery);



// =====================
// Editor plugins
// =====================
//
+function($){


  provider.initEditors = function() {

    provider.initSummernote();

  };





  provider.initSummernote = function() {
    if ( ! $.fn.summernote ) {
      return;
    }


    provider.provide('summernote', function(){
      var options = {
        dialogsInBody: true,
        dialogsFade: true
      };
      options = $.extend(options, app.getDataOptions( $(this) ));

      if ( options.toolbar ) {
        switch( options.toolbar.toLowerCase() ) {
          case 'slim':
            options.toolbar = [
              // [groupName, [list of button]]
              ['style', ['bold', 'underline', 'clear']],
              ['color', ['color']],
              ['para', ['ul', 'ol']],
              ['insert', ['link', 'picture']]
            ];
            break;

          case 'full':
            options.toolbar = [
              // [groupName, [list of button]]
              ['para_style', ['style']],
              ['style', ['bold', 'italic', 'underline', 'clear']],
              ['font', ['strikethrough', 'superscript', 'subscript']],
              ['fontsize', ['fontname', 'fontsize', 'height']],
              ['color', ['color']],
              ['para', ['ul', 'ol', 'paragraph', 'hr']],
              ['table', ['table']],
              ['insert', ['link', 'picture', 'video']],
              ['do', ['undo', 'redo']],
              ['misc', ['fullscreen', 'codeview', 'help']]
            ];
            break;
        }
      }

      $(this).summernote(options);
    });



    $(document).on('click', '[data-summernote-edit]', function(){
      var target = $(this).data('summernote-edit');
      $(target).summernote({focus: true});
    });


    $(document).on('click', '[data-summernote-save]', function(){
      var target = $(this).data('summernote-save');
      var callback = $(this).data('callback');
      var markup = $(target).summernote('code');
      $(target).summernote('destroy');
      app.call(callback, markup);
    });

  };






  provider.initQuill = function() {
    if ( window['Quill'] === undefined ) {
      return;
    }


    provider.provide('quill', function(){

      var options = {
        theme: 'snow'
      };

      var toolbarFullOptions = [
        [
          { 'font': [] },
          { 'header': [1, 2, 3, 4, 5, 6, false] },
          { 'size': ['small', false, 'large', 'huge'] }
        ],
        ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
        [{ 'script': 'sub'}, { 'script': 'super' }],
        [{ 'header': 1 }, { 'header': 2 }, 'blockquote', 'code-block'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'indent': '-1'}, { 'indent': '+1' }],
        [{ 'direction': 'rtl' }, { 'align': [] }],        // text direction
        ['link', 'image', 'video'],
        ['clean']                                         // remove formatting button
      ];

      $.extend(options, app.getDataOptions( $(this) ));

      if ( options.toolbar !== undefined ) {
        var toolbar = options.toolbar.toLowerCase();
        if ( toolbar == 'full' ) {

          // TODO:
          // Load highlight js
          /*
          $LAB.script('highlight/highlight.pack.js');
          if ( options.codeStyle === undefined ) {
            app.loadStyle('highlight/styles/monokai-sublime.css', app.dir.vendor);
          }
          else {
            app.loadStyle('highlight/styles/'+ options.codeStyle +'.css', app.dir.vendor);
          }
          */

          options.modules = {
            //syntax: 'true',
            toolbar: toolbarFullOptions
          };
        }
      }

      new Quill( $(this)[0], options);

    });


  };



}(jQuery);



// =====================
// Emoji plugins
// =====================
//
+function($){


  provider.initEmojies = function() {

    provider.initEmojione();

  };


  provider.initEmojione = function() {
    if ( window["emojione"] === undefined ) {
      return;
    }

    emojione.imageType = 'svg';
    emojione.sprites = true;
    emojione.ascii = true;
    emojione.imagePathSVGSprites = app.dir.vendor +'/emojione/emojione.svg';

    provider.provide('emoji', function(){
      var original = $(this).html();
      // use .shortnameToImage if only converting shortnames (for slightly better performance)
      var converted = emojione.toImage(original);
      $(this).html(converted);
    });

  };


}(jQuery);



// =====================
// Form plugins
// =====================
//
+function($){


  provider.initForms = function() {

    provider.initSelectpicker();
    provider.initDatepicker();
    provider.initMinicolor();
    provider.initClockpicker();
    provider.initMaxlength();
    provider.initStrength();
    provider.initTagsinput();
    provider.initKnob();
    provider.initNouislider();
    provider.initSwitchery();
    provider.initFormatter();
    provider.initValidation();
    provider.initWizard();

  };



  // Selectpicker
  //
  provider.initSelectpicker = function() {

    if ( ! $.fn.selectpicker ) {
      return;
    }

    provider.provide('selectpicker', function(){
      $(this).selectpicker({
        iconBase: '',
        tickIcon: 'ti-check',
        style: 'btn-light'
      });
    });

  };




  // Datepicker
  //
  provider.initDatepicker = function() {
    if ( ! $.fn.datepicker ) {
      return;
    }

    $.fn.datepicker.defaults.multidateSeparator = ", ";

    provider.provide('datepicker', function(){
      if ( $(this).prop("tagName") == 'INPUT' ) {
        $(this).datepicker();
      }
      else {
        $(this).datepicker({
          inputs: [$(this).find('input:first'), $(this).find('input:last')]
        });
      }
    });
  };




  // Minicolor
  //
  provider.initMinicolor = function() {
    if ( ! $.fn.minicolors ) {
      return;
    }

    provider.provide('colorpicker', function(){
      var options = {
        change: function(value, opacity) {
          if( !value ) return;
          if( opacity ) value += ', ' + opacity;
        },
        theme: 'bootstrap'
      };


      options = $.extend( options, app.getDataOptions( $(this) ));

      if ( 'rgba' === options.format ) {
        options.format = 'rgb';
        options.opacity = true;
      }

      if ( $(this).attr('data-swatches') ) {
        options.swatches = $(this).attr('data-swatches').split('|');
      }


      $(this).minicolors( options );
    });


  }




  // Clockpicker
  //
  provider.initClockpicker = function() {
    if ( ! $.fn.clockpicker ) {
      return;
    }

    provider.provide('clockpicker', function(){
      $(this).clockpicker({
        donetext: 'Done'
      });
    });

  }




  // Max length control
  //
  provider.initMaxlength = function() {
    if ( ! $.fn.maxlength ) {
      return;
    }

    provider.provide('maxlength', function(){
      var options = {
        warningClass: 'badge badge-warning',
        limitReachedClass: 'badge badge-danger',
        placement: 'bottom-right-inside',
      };

      options = $.extend( options, app.getDataOptions( $(this) ));
      $(this).maxlength(options);
    });

  }




  // Password strength
  //
  provider.initPwStrength = function() {
    if ( ! $.fn.pwstrength ) {
      return;
    }

    provider.provide('pwstrength', function(){
      var options = {
        ui : {
          bootstrap4: true,
          progressBarEmptyPercentage: 0,
          showVerdicts: false
        },
        common : {
          usernameField: $(this).dataAttr('username', '#username')
        }
      }

      $(this).pwstrength(options);
      $(this).add( $(this).next() ).wrapAll('<div class="pwstrength"></div>');

      // Vertical progress
      if ( $(this).is('[data-vertical="true"]') ) {
        var height = $(this).outerHeight() - 10,
            right  = -height / 2 + 7,
            bottom = height / 2 + 4;
        $(this).next('.progress').css({
          width: height,
          right: right,
          bottom: bottom
        });
      }
    });

  }




  // Tags input
  //
  provider.initTagsinput = function() {
    if ( ! $.fn.tagsinput ) {
      return;
    }

    provider.provide('tagsinput', function(){
      $(this).tagsinput();
    });

  }




  // Knob
  //
  provider.initKnob = function() {
    if ( ! $.fn.knob ) {
      return;
    }

    provider.provide('knob', function(){
      var options = {
        thickness: .1,
        width: 120,
        height: 120,
        fgColor: app.colors.primary,
        bgColor: app.colors.bg,
      };

      options = $.extend( options, app.getDataOptions( $(this) ));
      $(this).knob( options );
    });

  }




  // NoUiSlider
  //
  provider.initNouislider = function() {
    if ( window['noUiSlider'] === undefined ) {
      return;
    }

    provider.provide('slider', function(index, element){
      var options = {
        range: {
          'min'     : Number( $(this).dataAttr('min', 0) ),
          'max'     : Number( $(this).dataAttr('max', 100) )
        },
        step        : 1,
        start       : $(this).dataAttr('value', 0),
        connect     : 'lower',
        margin      : 0,
        limit       : 100,
        orientation : 'horizontal',
        direction   : 'ltr',
        tooltips    : false,
        animate     : true,
        behaviour   : 'tap',

        format: {
          to: function ( value ) {
            return value;
          },
          from: function ( value ) {
            return value;
          }
        }
      }

      options = $.extend( options, app.getDataOptions( $(this) ));

      var target      = $(this).dataAttr('target', 'none');

      // If it's range slider
      if ( typeof options.start === 'string' && options.start.indexOf(',') > -1 ) {
        options.start = options.start.split(",");


        if ( !$(this).hasDataAttr('connect') ) {
          options.connect = true;
        }

        if ( !$(this).hasDataAttr('behaviour') ) {
          options.behaviour = 'tap-drag';
        }
      }
      else {
        delete options.limit; // Limit option should be available for linear sliders
      }

      // If it's vertical
      if ( options.orientation == 'vertical' ) {
        if ( !$(this).hasDataAttr('direction') ) {
          options.direction = 'rtl';
        }
      }

      // Target
      if ( target != 'none' ) {
        if ( target == 'next' ) {
          target = $(this).next();
        }
        else if ( target == 'prev' ) {
          target = $(this).prev();
        }
      }


      // Create it
      noUiSlider.create(element, options);

      // Event update
      element.noUiSlider.on('update', function(values, handle) {
        var strVal = values.toString();
        $(target).text(strVal).val(strVal);

        if ( $(element).hasDataAttr('on-update') ) {
          app.call( $(element).data('on-update'), values );
        }

      });

      // Event change
      element.noUiSlider.on('change', function(values, handle) {
        if ( $(element).hasDataAttr('on-change') ) {
          app.call( $(element).data('on-change'), values );
        }

      });
    });

  }




  // Switchery
  //
  provider.initSwitchery = function() {
    if ( window['Switchery'] === undefined ) {
      return;
    }

    provider.provide('switchery', function(){
      var options = {
        color: app.colors.primary,
        speed: '0.5s'
      }

      options = $.extend( options, app.getDataOptions( $(this) ));
      new Switchery(this, options);
    });

  }




  // Mask / Formatter
  //
  provider.initFormatter = function() {
    if ( ! $.fn.formatter ) {
      return;
    }

    provider.provide('formatter', function(){
      var options = {
        pattern: $(this).data('format'),
        persistent: $(this).dataAttr('persistent', true),
      }

      $(this).formatter( options );
    });

  }




  // Validator
  //
  provider.initValidation = function() {
    if ( ! $.fn.validator ) {
      return;
    }

    $.fn.validator.Constructor.FOCUS_OFFSET = 100;

    provider.provide('validation', function(){
      $(this).validator();
    });


    $(document).on('click', '[data-perform="validation"]', function(){
      var target = app.getTarget($(this));

      if ( target == undefined) {
        $(this).parents('[data-provide="validation"]').validator('validate');
      }
      else {
        $(target).parents('[data-provide="validation"]').validator('validate');
      }
    });

  }




  // Wizard
  //
  provider.initWizard = function() {
    if ( ! $.fn.bootstrapWizard ) {
      return;
    }

    provider.provide('wizard', function(){

      var wizard   = $(this);
      var nav_item = $(this).find('.nav-item');
      var tab_pane = $(this).find('.tab-pane');

      wizard.bootstrapWizard({
        tabClass:         'nav-process',
        nextSelector:     '[data-wizard="next"]',
        previousSelector: '[data-wizard="prev"]',
        firstSelector:    '[data-wizard="first"]',
        lastSelector:     '[data-wizard="last"]',
        finishSelector:   '[data-wizard="finish"]',
        backSelector:     '[data-wizard="back"]',

        onTabClick: function(tab, navigation, index) {
          if ( !wizard.is('[data-navigateable="true"]') ) {
            return false;
          }
        },


        onNext: function(tab, navigation, index) {

          var current_index = wizard.bootstrapWizard('currentIndex');
          var curr_tab = tab_pane.eq(current_index);
          var tab = tab_pane.eq(index);

          // Validator
          var validator_selector = '[data-provide="validation"]';
          var validator = curr_tab.find(validator_selector).addBack(validator_selector);
          if ( validator.length ) {
            validator.validator('validate');
            if ( validator.find('.has-error').length ) {
              return false;
            }
          }


          // Callback
          //
          if ( wizard.hasDataAttr('on-next') ) {
            app.call( wizard.data('on-next'), tab, navigation, index );
          }
        },


        onBack: function(tab, navigation, index) {

          // Callback
          //
          if ( wizard.hasDataAttr('on-back') ) {
            app.call( wizard.data('on-back'), tab, navigation, index );
          }
        },


        onPrevious: function(tab, navigation, index) {

          // Callback
          //
          if ( wizard.hasDataAttr('on-previous') ) {
            app.call( wizard.data('on-previous'), tab, navigation, index );
          }
        },


        onTabShow: function(tab, navigation, index) {

          var tab = tab_pane.eq(index);
          var nav = nav_item.eq(index);
          var max = wizard.bootstrapWizard('navigationLength');

          // Finish button
          if ( index == max ) {
            wizard.find('[data-wizard="next"]').addClass('d-none');
            wizard.find('[data-wizard="finish"]').removeClass('d-none');
          }
          else {
            wizard.find('[data-wizard="next"]').removeClass('d-none');
            wizard.find('[data-wizard="finish"]').addClass('d-none');
          }

          // Nav classes
          navigation.children().removeClass('processing');
          navigation.children(':lt('+ index +'):not(.complete)').addClass('complete');
          nav.addClass('processing');

          if ( !wizard.is('[data-stay-complete="true"]') ) {
            navigation.children(':gt('+ index +').complete').removeClass('complete');
          }

          // Ajax load
          if ( tab.hasDataAttr('url') ) {
            tab.load( tab.data('url') );
          }

          // Callback for tab
          if ( tab.hasDataAttr('callback') ) {
            app.call( tab.data('callback'), tab );
          }

          // Callback for wizard
          //
          if ( wizard.hasDataAttr('on-tab-show') ) {
            app.call( wizard.data('on-tab-show'), tab, navigation, index );
          }

        },


        onFinish: function(tab, navigation, index) {

          var curr_tab = tab_pane.eq(index);

          // Validator
          var validator_selector = '[data-provide="validation"]';
          var validator = curr_tab.find(validator_selector).addBack(validator_selector);
          if ( validator.length ) {
            validator.validator('validate');
            if ( validator.find('.has-error').length ) {
              validator.closest('form').one('submit', function(e) {
                e.preventDefault();
              });
              return false;
            }
          }

          // Navigation
          var nav = nav_item.eq(index);
          nav.addClass('complete').removeClass('processing');

          // Callback
          //
          if ( wizard.hasDataAttr('on-finish') ) {
            app.call( wizard.data('on-finish'), tab, navigation, index );
          }

        },


      });

    });

  }







  // Typeahead
  //
  provider.initTypeahead = function() {



  };






}(jQuery);



// =====================
// Icon plugins
// =====================
//
+function($){


  provider.initIcons = function() {

    provider.initI8icons();

  };


  provider.initI8icons = function() {

    provider.provide('iconI8', function(){
      $(document).i8icons(function(icons) {
        icons.defaultIconSetUrl(app.dir.vendor +'i8-icon/i8-color-icons.svg');
      });
    });

  };



}(jQuery);



// =====================
// Map plugins
// =====================
//
+function($){

  provider.initMaps = function() {

  };


  provider.initMap = function() {

  };



  provider.initMapael = function() {

  };


}(jQuery);



// =====================
// Table plugins
// =====================
//
+function($){



  provider.initTables = function() {

    provider.initBootstrapTable();

  };




  provider.initBootstrapTable = function() {
    if ( ! $.fn.bootstrapTable ) {
      return;
    }

    jQuery.fn.bootstrapTable.defaults.classes = 'table';

    provider.provide('table', function(){
      $(this).bootstrapTable();
    });


    $('.fixed-table-body').perfectScrollbar();

  };




  provider.initJsGrid = function() {
    if ( ! $.fn.jsGrid ) {
      return;
    }
  };




  provider.initDatatables = function() {
    if ( ! $.fn.DataTable ) {
      return;
    }

    provider.provide('datatables', function(){
      $(this).DataTable();
    });

  };





}(jQuery);



// =====================
// UI plugins
// =====================
//
+function($){



  provider.initUIs = function() {

    provider.initSweetalert2();
    provider.initAnimsition();
    provider.initLity();
    provider.initSortable();
    provider.initShepherd();
    provider.initFilterizr();

  };





  provider.initSweetalert2 = function() {
    if ( window['swal'] === undefined ) {
      return;
    }

    sweetAlert.setDefaults({
      confirmButtonClass: 'btn btn-bold btn-primary',
      cancelButtonClass: 'btn btn-bold btn-secondary',
      buttonsStyling: false
    });

  };



  // Animsition page transition
  //
  provider.initAnimsition = function() {
    if ( ! $.fn.animsition ) {
      return;
    }

    provider.provide('.animsition', function(){

      $(this).animsition({
        linkElement: '[data-provide~="animsition"], .animsition-link',
        loadingInner: '',
      });
    }, true);

  };




  // Lity
  //
  provider.initLity = function() {
    if ( window['lity'] === undefined ) {
      return;
    }

    $(document).on('click', '[data-provide~="lity"]', lity);

  };




  // Dragable / Sortable
  //
  provider.initSortable = function() {
    if ( window['sortable'] === undefined ) {
      return;
    }

    provider.provide('sortable', function(index, element){
      sortable(element, {
        dragImage: null,
        forcePlaceholderSize: true,
        items: $(this).dataAttr('items', null),
        handle: $(this).dataAttr('sortable-handle', null)
      });

      sortable($(this))[0].addEventListener('sortupdate', function(e) {

        if ( !$(this).hasDataAttr('on-change') ) {
          return;
        }

        var callback = $(this).data('on-change');

        app.call(callback, e.detail);
      });
    });

  };




  // Tour
  //
  provider.initShepherd = function() {
    if ( window['Shepherd'] === undefined ) {
      return;
    }

    Shepherd.on('start', function() {
      $('body').prepend('<div class="app-backdrop backdrop-tour"></div>');
    });

    Shepherd.on('inactive', function() {
      $('.app-backdrop.backdrop-tour').remove();
    });

  };




  // Shuffle
  //
  provider.initShuffle = function() {
    if ( window['Shuffle'] === undefined ) {
      return;
    }

    var Shuffle = window.Shuffle;

    Shuffle.options.itemSelector = '[data-shuffle="item"]';
    Shuffle.options.sizer = '[data-shuffle="sizer"]';
    Shuffle.options.delimeter = ',';
    Shuffle.options.speed = 500;


    provider.provide('shuffle', function(){

      var list = $(this).find('[data-shuffle="list"]');
      var filter = $(this).find('[data-shuffle="filter"]');
      var shuffleInstance = new Shuffle(list);



      if ( filter.length ) {

        $(filter).find('[data-shuffle="button"]').each( function() {
          $(this).on('click', function() {
            var btn = $(this);
            var isActive = btn.hasClass('active');
            var btnGroup = btn.data('group');

            $(this).closest('[data-shuffle="filter"]').find('[data-shuffle="button"].active').removeClass('active');

            var filterGroup;
            if (isActive) {
              btn.removeClass('active');
              filterGroup = Shuffle.ALL_ITEMS;
            } else {
              btn.addClass('active');
              filterGroup = btnGroup;
            }

            shuffleInstance.filter(filterGroup);
          });
        });

      }


      $( this ).imagesLoaded( function() {
        shuffleInstance.layout()
      } );

    });

  };




  // PhotoSwipe
  //
  provider.initPhotoswipe = function() {
    if ( ! $.fn.photoSwipe ) {
      return;
    }

    provider.provide('photoswipe', function(){
      var photoswipe = $(this);
      var selector = $(this).dataAttr('slide-selector', 'img');

      var options = {};
      var cast = {
        escKey: 'bool',
        loop: 'bool',
        pinchToClose: 'bool',
        arrowKeys: 'bool',
        history: 'bool',
        modal: 'bool',
        index: 'num',
        bgOpacity: 'num',
        timeToIdle: 'num',
        spacing: 'num',
        spacing: 'array',
      }

      options = $.extend( options, app.getDataOptions( $(this), cast ));

      var events = {
        close: function() {
          if ( photoswipe.hasDataAttr('on-close') ) {
            app.call( photoswipe.data('on-close') );
          }
        }
      };

      $(this).photoSwipe(selector, options, events);
    });

  };



  // Make an element fullscreen
  //
  provider.initFullscreen = function() {
    if ( window['screenfull'] === undefined ) {
      return;
    }

    if ( ! screenfull.enabled ) {
      return;
    }

    var selector = '[data-provide~="fullscreen"]';

    $(selector).each(function(){
      $(this).data('fullscreen-default-html', $(this).html());
    });

    document.addEventListener(screenfull.raw.fullscreenchange, function() {
      if (screenfull.isFullscreen) {
        $(selector).each(function(){
          $(this).addClass('is-fullscreen')
        });
      }
      else {
        $(selector).each(function(){
          $(this).removeClass('is-fullscreen')
        });
      }
    });

    $(document).on('click', selector, function(){
      screenfull.toggle();
    });

  };



  // Swiper carousel/slider
  //
  provider.initSwiper = function() {
    if ( window['Swiper'] === undefined ) {
      return;
    }

    provider.provide('swiper', function(){
      var options = {
        autoplay: 0,
        speed: 1000,
        loop: true,
        breakpoints: {
          // when window width is <= 640px
          480: {
            slidesPerView: 1
          }
        }
      };

      var swiper = $(this);

      if ( swiper.find('.swiper-button-next').length ) {
        options.nextButton = '.swiper-button-next';
      }

      if ( swiper.find('.swiper-button-prev').length ) {
        options.prevButton = '.swiper-button-prev';
      }

      if ( swiper.find('.swiper-pagination').length ) {
        options.pagination = '.swiper-pagination';
        options.paginationClickable = true;

        swiper.addClass('swiper-pagination-outside');
      }

      options = $.extend( options, app.getDataOptions( $(this) ));

      new Swiper ( swiper, options );

    });

  };




}(jQuery);



// =====================
// Upload plugins
// =====================
//
+function($){



  provider.initUploads = function() {

    provider.initDropify();
    provider.initDropzone();

  };


  provider.initDropify = function() {
    if ( ! $.fn.dropify ) {
      return;
    }

    provider.provide('dropify', function(){
      $(this).dropify();
    });

  }



  provider.initDropzone = function() {
    if ( ! $.fn.dropzone ) {
      return;
    }

    Dropzone.autoDiscover = false;

    provider.provide('dropzone', function(){
      var options = {};
      options = $.extend( options, app.getDataOptions( $(this) ));
      $(this).addClass('dropzone');
      $(this).dropzone( options );
    });

  }


}(jQuery);



// =====================
// Editor plugins
// =====================
//
+function($){


  provider.initMiscs = function() {

    provider.initJustifiedGallery();

  };


  provider.initFullcalendar = function() {
    if ( ! $.fn.fullCalendar ) {
      return;
    }

  };






  provider.initJustifiedGallery = function() {
    if ( ! $.fn.justifiedGallery ) {
      return;
    }


    provider.provide('justified', function(){
      var options = {
        captions: false,
        cssAnimation: true,
        imagesAnimationDuration: 500
      };

      $.extend(options, app.getDataOptions( $(this) ))
      $(this).justifiedGallery(options);
    });

  };





  // Animate On Scroll
  //
  provider.initAos = function() {

    if ( window['AOS'] === undefined ) {
      return;
    }

    provider.provide('aos', function(){
      AOS.init({
        duration: 800
      });
    });

  };





  provider.initTyped = function() {

    if ( window['Typed'] === undefined ) {
      return;
    }


    provider.provide('typed', function(){
      var strings = $(this).data('type').split('|');
      var options = {
        strings: strings,
        typeSpeed: 50,
        backSpeed: 30,
        loop: true
      };

      $.extend(options, app.getDataOptions( $(this) ))
      var typed = new Typed( $(this)[0], options );

    });

  };




}(jQuery);


// =====================
// Map
// =====================
//
+function($){


  app.map = function() {

    $('[data-provide~="map"]').each(function() {

      var setting = $.extend({}, app.defaults.googleMap, app.getDataOptions($(this)));

      var map = new google.maps.Map( $(this)[0], {
        center: {
          lat: Number(setting.lat),
          lng: Number(setting.lng)
        },
        zoom: Number(setting.zoom)
      });

      var marker = new google.maps.Marker({
        position: {
          lat: Number(setting.markerLat),
          lng: Number(setting.markerLng)
        },
        map: map,
        animation: google.maps.Animation.DROP,
        icon: setting.markerIcon
      });

      var infowindow = new google.maps.InfoWindow({
        content: $(this).dataAttr('info', '')
      });

      marker.addListener('click', function() {
        infowindow.open(map, marker);
      });

      switch (setting.style) {
        case 'light':
          map.set('styles', [{"featureType":"water","elementType":"geometry","stylers":[{"color":"#e9e9e9"},{"lightness":17}]},{"featureType":"landscape","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":20}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#ffffff"},{"lightness":17}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"color":"#ffffff"},{"lightness":29},{"weight":0.2}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":18}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":16}]},{"featureType":"poi","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":21}]},{"featureType":"poi.park","elementType":"geometry","stylers":[{"color":"#dedede"},{"lightness":21}]},{"elementType":"labels.text.stroke","stylers":[{"visibility":"on"},{"color":"#ffffff"},{"lightness":16}]},{"elementType":"labels.text.fill","stylers":[{"saturation":36},{"color":"#333333"},{"lightness":40}]},{"elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"transit","elementType":"geometry","stylers":[{"color":"#f2f2f2"},{"lightness":19}]},{"featureType":"administrative","elementType":"geometry.fill","stylers":[{"color":"#fefefe"},{"lightness":20}]},{"featureType":"administrative","elementType":"geometry.stroke","stylers":[{"color":"#fefefe"},{"lightness":17},{"weight":1.2}]}]);
          break;

        case 'dark':
          map.set('styles', [{"featureType":"all","elementType":"labels.text.fill","stylers":[{"saturation":36},{"color":"#000000"},{"lightness":40}]},{"featureType":"all","elementType":"labels.text.stroke","stylers":[{"visibility":"on"},{"color":"#000000"},{"lightness":16}]},{"featureType":"all","elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"administrative","elementType":"geometry.fill","stylers":[{"color":"#000000"},{"lightness":20}]},{"featureType":"administrative","elementType":"geometry.stroke","stylers":[{"color":"#000000"},{"lightness":17},{"weight":1.2}]},{"featureType":"landscape","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":20}]},{"featureType":"poi","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":21}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#000000"},{"lightness":17}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"color":"#000000"},{"lightness":29},{"weight":0.2}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":18}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":16}]},{"featureType":"transit","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":19}]},{"featureType":"water","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":17}]}])
          break;

        default:
          if ( Array.isArray(setting.style) ) {
            map.set('styles', setting.style);
          }
      }

    });
  }



}(jQuery);




// =====================
// Modaler
// =====================
//
+function($){



  app.modaler = function(options) {

    var setting = $.extend({}, app.defaults.modaler, options);



    var handleCallback = function() {

      // Bootstrap modal events
      //
      if ( setting.onShow ) {
        $('#'+ id).on('show.bs.modal', function(e){
          app.call( setting.onShow, e);
        });
      }

      if ( setting.onShown ) {
        $('#'+ id).on('shown.bs.modal', function(e){
          app.call( setting.onShown, e);
        });
      }

      if ( setting.onHide ) {
        $('#'+ id).on('hide.bs.modal', function(e){
          app.call( setting.onHide, e);
        });
      }

      if ( setting.onHidden ) {
        $('#'+ id).on('hidden.bs.modal', function(e){
          app.call( setting.onHidden, e);
        });
      }


      // Handle confirm callback
      //
      $('#'+ id).find('[data-perform="confirm"]').on('click', function(){

        // Hasn't set
        if ( setting.onConfirm == null ) {
          return;
        }

        // Is a function
        if ( $.isFunction(setting.onConfirm) ) {
          setting.onConfirm($('#'+ id));
          return;
        }

        // Is string value, so call it
        if ( setting.onConfirm.substring ) {
          app.call( setting.onConfirm, $('#'+ id) );
        }

      });


      // Handle cancel callback
      //
      $('#'+ id).find('[data-perform="cancel"]').on('click', function(){

        // Hasn't set
        if ( setting.onCancel == null ) {
          return;
        }

        // Is a function
        if ( $.isFunction(setting.onCancel) ) {
          setting.onCancel($('#'+ id));
          return;
        }

        // Is string value, so call it
        if ( setting.onCancel.substring ) {
          app.call( setting.onCancel, $('#'+ id) );
        }

      });
    }





    if ( setting.modalId ) {
      $('#'+ setting.modalId).modal('show');
      return;
    }


    var id = 'modal-'+ app.guid();



    //----------------------------------
    // We recieve modal markup from url
    //
    if (setting.isModal) {

      $('<div>').load( setting.url, function(){
        $('body').append( $(this).find('.modal').attr('id', id).outerHTML() );

        $('#'+ id).modal('show');


        // Destroy after close
        //
        if ( setting.autoDestroy ) {
          $('#'+ id).on('hidden.bs.modal', function(){
            $('#'+ id).remove();
          });
        }
        else {
          $(setting.this).attr('data-modal-id', id);
        }


        handleCallback();


      });
    }





    ////----------------------------------
    // We should design the modal
    //
    else {

      switch (setting.size) {
        case 'sm':
          setting.size = 'modal-sm';
          break;

        case 'lg':
          setting.size = 'modal-lg';
          break;

        default:
          //setting.size = '';
      }


      if ( setting.type ) {
        setting.type = 'modal-'+ setting.type;
      }


      // Header code
      //
      var html_header = '';
      if ( setting.headerVisible ) {
        html_header +=
          '<div class="modal-header"> \
            <h5 class="modal-title">'+ setting.title +'</h5> \
            <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span></button> \
          </div>';
      }


      // Footer code
      //
      var html_footer = '';
      if ( setting.footerVisible ) {
        html_footer += '<div class="modal-footer">';

        if ( setting.cancelVisible ) {
          html_footer += '<button class="'+ setting.cancelClass +'" data-dismiss="modal" data-perform="cancel">'+ setting.cancelText +'</button>';
        }

        if ( setting.confirmVisible ) {
          html_footer += '<button class="'+ setting.confirmClass +'" data-dismiss="modal" data-perform="confirm">'+ setting.confirmText +'</button>';
        }

        html_footer += '</div>';
      }

      // Modal code
      //
      var modal_html =
          '<div class="modal fade '+ setting.type +'" id="'+ id +'" tabindex="-1"'+ ( !setting.backdrop ? ' data-backdrop="false"' : '') +'> \
            <div class="modal-dialog '+ setting.size +'"> \
              <div class="modal-content"> \
                '+ html_header +' \
                <div class="modal-body '+ setting.bodyExtraClass +'"> \
                  '+ setting.spinner +' \
                </div> \
                '+ html_footer +' \
              </div> \
            </div> \
          </div>';


      // Show modal
      $('body').append(modal_html);
      $('#'+ id).modal('show');


      // Destroy after close
      //
      if ( setting.autoDestroy ) {
        $('#'+ id).on('hidden.bs.modal', function(){
          $('#'+ id).remove();
        });
      }
      else {
        $(setting.this).attr('data-modal-id', id);
      }


      // Load data into the modal
      //
      if ( setting.url ) {
        $('#'+ id).find('.modal-body').load(setting.url, function(){
          //$(this).removeClass('p-a-0');
          handleCallback();
        });
      }
      else if ( setting.html ) {
        $('#'+ id).find('.modal-body').html(setting.html);
        handleCallback();
      }
      else if ( setting.target ) {
        $('#'+ id).find('.modal-body').html( $(setting.target).html() );
        handleCallback();
      }




    }




  }


  // Enable data attribute options
  $(document).on('click', '[data-provide~="modaler"]', function(){
    app.modaler( app.getDataOptions($(this)) );
    //app.modaler.apply($(this), options);
  });




}(jQuery);



// =====================
// Toast plugin
// =====================
//
+function($){


  app.toast = function(text, options) {

    var setting = $.extend({}, app.defaults.toast, options);


    // Make sure .the-toast exists
    if ($('.toast').length < 1) {
      $('<div class="toast"><div class="text"></div><div class="action"></div></div>').appendTo('body');
    }
    var $toast = $('.toast');

    // Action HTML
    var action = '';
    if (setting.actionTitle != '') {
      action = '<a class="text-'+ setting.actionColor +'" href="'+ setting.actionUrl +'">'+ setting.actionTitle +'</a>'
    }

    // Close previous toast if it is open
    if ($toast.hasClass('reveal')) {
      $toast
        .finish()
        .queue(function(next){
          $(this).removeClass('reveal');
          next();
        })
        .delay(300);
    }

    // Configure the toast and show it
    $toast
      .delay(1)
      .queue(function(next){
        $(this).find('.text').text(text).next('.action').html(action);
        $(this).addClass('reveal');
        next();
      })
      .delay(setting.duration)
      .queue(function(next){
        $(this).removeClass('reveal');
        next();
      });

  }


  // Enable data attribute options
  $(document).on('click', '[data-provide~="toast"]', function(){
    var text = $(this).data('text');
    app.toast(text, app.getDataOptions($(this)) );
  });



}(jQuery);



// =====================
// Page aside
// =====================
//
+function($, window){

  var aside = {};

  aside.init = function() {

    $('.aside-body').perfectScrollbar();

    // Handle page aside toggler
    $(document).on('click', '.aside-toggler', function() {
      aside.toggle();
    });

  };


  aside.toggle = function() {
    $('body').toggleClass('aside-open');
  }


  aside.open = function() {
    $('body').addClass('aside-open');
  }


  aside.close = function() {
    $('body').removeClass('side-open');
  }


  window.aside = aside;
}(jQuery, window);



// =====================
// Topbar
// =====================
//
+function($, window){

  var topbar = {};

  topbar.init = function() {

    // Scrollable
    //
    $('.topbar .list-group').each(function() {
      if ($(this).height() > 265) {
        $(this).perfectScrollbar();
      }
    });

  };


  // Toggle fix/unfix state
  //
  topbar.toggleFix = function() {
    $('.topbar').toggleClass('topbar-unfix');
    app.toggleState('topbar.fixed');
  }


  // Fix to top
  //
  topbar.fix = function() {
    $('.topbar').removeClass('topbar-unfix');
    app.state('topbar.fixed', true);
  }


  // Unfix from top
  //
  topbar.unfix = function() {
    $('.topbar').addClass('topbar-unfix');
    app.state('topbar.fixed', false);
  }



  // Return 'true' if topbar is fixed to top
  //
  topbar.isFixed = function() {
    if ( $('.topbar.topbar-unfix').length ) {
      return false;
    }
    return true;
  }

  window.topbar = topbar;
}(jQuery, window);



// =====================
// Sidebar
// =====================
//
+function($, window){

  var sidebar = {};

  sidebar.init = function() {

    // Scrollable
    //
    $('.sidebar-navigation').perfectScrollbar();



    // Handle sidebar openner
    //
    $(document).on('click', '.sidebar-toggler', function() {
      sidebar.open();
    });



    // Close sidebar when backdrop touches
    //
    $(document).on('click', '.backdrop-sidebar', function(){
      sidebar.close();
    });



    // Slide up/down menu item on click
    //
    $(document).on('click', '.sidebar .menu-link', function(){
      var $submenu = $(this).next('.menu-submenu');
      if ($submenu.length < 1)
        return;

      if ($submenu.is(":visible")) {
        $submenu.slideUp(function(){
          $('.sidebar .menu-item.open').removeClass('open');
        });
        $(this).removeClass('open');
        return;
      }

      $('.sidebar .menu-submenu:visible').slideUp();
      $('.sidebar .menu-link').removeClass('open');
      $submenu.slideToggle(function(){
        $('.sidebar .menu-item.open').removeClass('open');
      });
      $(this).addClass('open');
    });

    // Handle fold toggler
    //
    $(document).on('click', '.sidebar-toggle-fold', function() {
      sidebar.toggleFold();
    });

  };




  sidebar.toggleFold = function() {
    $('body').toggleClass('sidebar-folded');
    app.toggleState('sidebar.folded');
  }

  sidebar.fold = function() {
    $('body').addClass('sidebar-folded');
    app.state('sidebar.folded', true);
  }

  sidebar.unfold = function() {
    $('body').removeClass('sidebar-folded');
    app.state('sidebar.folded', false);
  }




  sidebar.open = function() {
    $('body').addClass('sidebar-open').prepend('<div class="app-backdrop backdrop-sidebar"></div>');
  }

  sidebar.close = function() {
    $('body').removeClass('sidebar-open');
    $('.backdrop-sidebar').remove();
  }


  window.sidebar = sidebar;
}(jQuery, window);



// =====================
// Quickview
// =====================
//
+function($, window){

  var quickview = {};

  quickview.init = function() {


    $('.quickview-body').perfectScrollbar();

    // Update scrollbar on tab change
    //
    $(document).on('shown.bs.tab', '.quickview-header a[data-toggle="tab"]', function (e) {
      $(this).closest('.quickview').find('.quickview-body').perfectScrollbar('update');
    })



    // Quickview closer
    //
    $(document).on('click', '[data-dismiss="quickview"]', function(){
      quickview.close( $(this).closest('.quickview') );
    });



    // Handle quickview openner
    //																																																																																																																																																																																																																																																																																																																																																								
    $(document).on('click', '[data-toggle="quickview"]', function(e) {
      e.preventDefault();
      var target = app.getTarget($(this));

      if (target == false) {
        quickview.close( $(this).closest('.quickview') )
      }
      else {
        quickview.toggle(target);
      }
    });



    // Close quickview when backdrop touches
    //
    $(document).on('click', '.backdrop-quickview', function(){
      var qv = $(this).attr('data-target');
      quickview.close(qv);
    });
    $(document).on('click', '.quickview .close, [data-dismiss="quickview"]', function(){
      var qv = $(this).closest('.quickview');
      quickview.close(qv);
    });

  };



  // Toggle open/close state
  //
  quickview.toggle = function(e) {
    if ( $(e).hasClass('reveal') ) {
      quickview.close(e);
    }
    else {
      quickview.open(e);
    }
  }



  // Open quickview
  //
  quickview.open = function(e) {
    var quickview = $(e);

    // Load content from URL if required
    if ( quickview.hasDataAttr('url') && 'true' !== quickview.data('url-has-loaded') ) {
      quickview.load( quickview.data('url'), function() {
        $('.quickview-body').perfectScrollbar();
        // Don't load it next time, if don't need to
        if ( quickview.hasDataAttr('always-reload') && 'true' === quickview.data('always-reload') ) {

        } else {
          quickview.data('url-has-loaded', 'true');
        }
      });
    }

    // Open it
    quickview.addClass('reveal').not('.backdrop-remove').after('<div class="app-backdrop backdrop-quickview" data-target="'+ e +'"></div>');
  };



  // Close quickview
  //
  quickview.close = function(e) {
    $(e).removeClass('reveal');
    $('.backdrop-quickview').remove();
  };



  window.quickview = quickview;
}(jQuery, window);



// =====================
// Dock
// =====================
//
+function($, window){

  var dock = {};
  var interval_blink = [],
      interval_shake = [];

  dock.init = function() {

    $('.dock-body').perfectScrollbar({
      wheelPropagation: false
    });



    // Handle dock openner
    //
    $(document).on('click', '[data-toggle="dock"]', function(e) {
      e.preventDefault();

      var target = app.getTarget( $(this) );
      dock.toggle( target, $(this) );
    });



    // Dock closer
    //
    $(document).on('click', '[data-dock="close"], [data-dismiss="dock"]', function(){
      dock.close( $(this).closest('.dock') );
    });


    // Handle minimize
    //
    $(document).on('click', '[data-dock="minimize"], .dock.minimize .dock-header', function(){
      dock.toggleMinimize( $(this).closest('.dock') );
    });


    // Handle maximize
    //
    $(document).on('click', '[data-dock="maximize"]', function(){
      dock.toggleMaximize( $(this).closest('.dock') );
    });


    // TODO:
    // Stop blink/shake when dock get focus
    //
    $(document).on('click', '.dock', function(){
      //var e = $(this).attr('id');
      //dock.stopBlink(e);
      //dock.stopShake(e);
    });



    // Close dock when backdrop touches
    //
    $(document).on('click', '.dock .close', function(){
      var dock = $(this).closest('.dock');
      dock.close(dock);
    });

  };


  // Toggle open/close
  //
  dock.toggle = function(target, toggler) {
    if ( $(target).hasClass('reveal') ) {
      dock.close(target);
    }
    else {
      dock.open(target, toggler);
    }
  };


  // Open dock
  //
  dock.open = function(target, toggler) {
    var dock_el = $(target),
        body_el = dock_el.find('.dock-body');

    dock_el.prependTo( dock_el.closest('.dock-list') ).addClass('reveal');

    // Load data from url
    if ( dock_el.hasDataAttr('url') && 'true' !== dock_el.data('url-has-loaded') ) {
      dock._loader( dock_el );
    }
    else if ( body_el.hasDataAttr('url') && 'true' !== body_el.data('url-has-loaded') ) {
      dock._loader( body_el );
    }

  };



  // Close dock
  //
  dock.close = function(e) {
    dock.unMaximize(e);
    $(e).removeClass('reveal minimize');
  };



  // Toggle minimize state
  //
  dock.toggleMinimize = function(e) {

    if ( $(e).hasClass('minimize') ) {
      $(e).removeClass('minimize');
    }
    else {
      dock.unMaximize(e);
      $(e).addClass('minimize');
    }

  };



  // Toggle maximize/fullscreen state
  dock.toggleMaximize = function(e) {
    if ( $(e).hasClass('maximize') ) {
      dock.unMaximize(e);
    }
    else {
      dock.maximize(e);
    }
  };


  // Make it fullscreen
  //
  dock.maximize = function(e) {
    $(e).removeClass('minimize').addClass('maximize').closest('.dock-list').addClass('maximize');
  };


  // Back to initial size from maximize state
  //
  dock.unMaximize = function(e) {
    $(e).removeClass('maximize').closest('.dock-list').removeClass('maximize');
  };



  // Blinking
  //
  dock.blink = function(e) {
    clearInterval(interval_blink[e]);
    $(e).toggleClass("blink");
    interval_blink[e] = setInterval(function(){
      $(e).toggleClass("blink");
    },1000)
  };

  dock.stopBlink = function(e) {
    clearInterval(interval_blink[e]);
    $(e).removeClass("blink");
  };



  // Shakeing
  //
  dock.shake = function(e) {
    clearInterval(interval_shake[e]);
    $(e).toggleClass("shake");
    interval_shake[e] = setInterval(function(){
      $(e).toggleClass("shake");
    },1500)
  };

  dock.stopShake = function(e) {
    clearInterval(interval_shake[e]);
    $(e).removeClass("shake");
  };


  // Private methods
  //
  dock._loader = function(target) {
    target.load( target.data('url'), function(){

      target.find('.dock-body').perfectScrollbar({
        wheelPropagation: false
      });

      // Callback function
      if ( target.hasDataAttr('on-load') ) {
        window[ target.data('on-load') ].call();
      }

      // Don't load it next time, if don't need to
      if ( target.hasDataAttr('always-reload') && 'true' === target.data('always-reload') ) {

      } else {
        target.data('url-has-loaded', 'true');
      }

    });
  };



  window.dock = dock;
}(jQuery, window);


// =====================
// Topbar menu (Horizontal menu)
// =====================
//
+function($, window){

  var topbar_menu = {};

  topbar_menu.init = function() {

    // Handle sidebar openner
    //
    $(document).on('click', '.topbar-menu-toggler', function() {
      topbar_menu.open();
    });



    // Close sidebar when backdrop touches
    //
    $(document).on('click', '.backdrop-topbar-menu', function(){
      topbar_menu.close();
    });



    // Don't follow in large devices
    //
    var breakon = app.breakpoint.lg;

    if ($('body').hasClass('topbar-toggleable-xs')) {
      breakon = app.breakpoint.xs;
    }
    else if ($('body').hasClass('topbar-toggleable-sm')) {
      breakon = app.breakpoint.sm;
    }
    else if ($('body').hasClass('topbar-toggleable-md')) {
      breakon = app.breakpoint.md;
    }

    if ($(document).width() > breakon) {
      return;
    }



    // Slide up/down menu item on click
    //
    $(document).on('click', '.topbar .menu-link', function(){
      var $submenu = $(this).next('.menu-submenu');
      if ($submenu.length < 1)
        return;

      if ($submenu.is(":visible")) {
        $submenu.slideUp(function(){
          $('.topbar .menu-item.open').removeClass('open');
        });
        $(this).removeClass('open');
        return;
      }

      $('.topbar .menu-submenu:visible').slideUp();
      $('.topbar .menu-link').removeClass('open');
      $submenu.slideDown(function(){
        $('.topbar .menu-item.open').removeClass('open');
      });
      $(this).addClass('open');
    });

  };



  // Open menu
  //
  topbar_menu.open = function() {
    $('body').addClass('topbar-menu-open').find('.topbar').prepend('<div class="app-backdrop backdrop-topbar-menu"></div>');
  }


  // Close menu
  //
  topbar_menu.close = function() {
    $('body').removeClass('topbar-menu-open');
    $('.backdrop-topbar-menu').remove();
  }


  window.topbar_menu = topbar_menu;
}(jQuery, window);



// =====================
// Lookup
// =====================
//
+function($, window){

  var lookup = {};

  lookup.init = function() {

    // Handle lookup openner
    //
    $(document).on('click', '[data-toggle="lookup"]', function(e) {
      e.preventDefault();
      var target = app.getTarget($(this));

      if (target == false) {
        lookup.close( $(this).closest('.lookup-fullscreen') )
      }
      else {
        lookup.toggle(target);
      }
    });

  };



  // Toggle open/close state of fullscreen lookup
  //
  lookup.toggle = function(e) {
    if ( $(e).hasClass('reveal') ) {
      lookup.close(e);
    }
    else {
      lookup.open(e);
    }
  };



  // Close fullscreen lookup
  //
  lookup.close = function(e) {
    $(e).removeClass('reveal');
    $('body').removeClass('no-scroll');
  };



  // Close fullscreen lookup
  //
  lookup.open = function(e) {
    $(e).addClass('reveal');
    $(e).find('.lookup-form input').focus();
    $('body').addClass('no-scroll');
  };


  window.lookup = lookup;
}(jQuery, window);


// =====================
// Cards
// =====================
//
+function($, window){

  var cards = {};

  cards.init = function() {

    // Close
    //
    $(document).on('click', '.card-btn-close', function() {
      $(this).parents('.card').fadeOut(600, function() {
        if ($(this).parent().children().length == 1) {
          $(this).parent().remove();
        }
        else {
          $(this).remove();
        }
      });
    });



    // Slide up/down
    //
    $(document).on('click', '.card-btn-slide', function(){
      $(this).toggleClass('rotate-180').parents('.card').find('.card-content').slideToggle();
    });



    // Maximize
    //
    $(document).on('click', '.card-btn-maximize', function(){
      $(this).parents('.card').toggleClass('card-maximize').removeClass('card-fullscreen');
    });



    // Fullscreen
    //
    $(document).on('click', '.card-btn-fullscreen', function(){
      $(this).parents('.card').toggleClass('card-fullscreen').removeClass('card-maximize');
    });



    // Refresh
    //
    $(document).on('click', '.card-btn-reload', function(e) {
      e.preventDefault();
      var url = $(this).attr('href');
      var $card = $(this).parents('.card');

      if (url == "#") {
        return;
      }

      $card.find('.card-loading').addClass('reveal');
      $card.find('.card-content').load(url, function(){
        $card.find('.card-loading').removeClass('reveal');
      });
    });



    // Carousel
    //
    $('.card-carousel').each(function(){
      var interval = false;

      if ( $(this).hasDataAttr('ride') ) {
        interval = 5000;
      }

      $(this).carousel({
        interval: interval
      });
    });

    $(document).on('click', '.card-btn-next', function(){
      $(this).parents('.card-carousel').carousel('next');
    });
    $(document).on('click', '.card-btn-prev', function(){
      $(this).parents('.card-carousel').carousel('prev');
    });
    $(document).on('click', '.card-carousel .carousel-indicators li', function(){
      $(this).parents('.card-carousel').carousel($(this).data('slide-to'));
      $(this).parent().find('.active').removeClass('active');
      $(this).addClass('active');
    });

  };

  cards.fix = function() {

  }

  window.cards = cards;
}(jQuery, window);





// =====================
// App
// =====================
//
+function($){



  // Plugins that embedded inside code.min.js
  //
  app.initCorePlugins = function() {

    provider.initAnimsition();

    // Enable using transform for Popper
    Popper.Defaults.modifiers.computeStyle.gpuAcceleration = false;

    // Enable tooltip
    //
    $('[data-provide~="tooltip"]').each(function() {
      var color = '';

      if ( $(this).hasDataAttr('tooltip-color') ) {
        color = ' tooltip-'+ $(this).data('tooltip-color');
      }

      $(this).tooltip({
        container: 'body',
        trigger: 'hover',
        template: '<div class="tooltip'+ color +'" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>'
      });
    });


    // Enable popover
    //
    $('[data-provide~="popover"]').popover({
      container: 'body'
    });



    // Scrollable
    //
    $('.modal-right .modal-body, .modal-left .modal-body').perfectScrollbar();
    $('.scrollable').perfectScrollbar({
      wheelPropagation: false,
      wheelSpeed: .5,
    });


    // Child areas that shouldn't work with Bootstrap's collapse plugin
    //
    $(document).on('click', '.no-collapsing', function(e){
      e.stopPropagation();
    })


  }



  // Plugins and small codes for theadmin
  //
  app.initThePlugins = function() {


    // Disable demonstrative links!
    //
    $(document).on('click', 'a[href="#"]', function(e){
      e.preventDefault();
    });


    // Back to top
    //
    $(document).on('click', '[data-provide~="scrollup"]', function() {
      $('html, body').animate({scrollTop : 0}, 600);
      return false;
    });


    // Fix for .nav-tabs dropdown-menu
    //
    $(document).on('click', '.nav-tabs .dropdown-item', function() {
      $(this).siblings('.dropdown-item.active').removeClass('active');
    });








    // Upload
    //
    $(document).on('click', '.file-browser', function() {
      var $browser = $(this);
      if ( $browser.hasClass('form-control') ) {
        setTimeout(function(){
          $browser.closest('.file-group').find('[type="file"]').trigger('click');
        },300);
      }
      else {
        var file = $browser.closest('.file-group').find('[type="file"]');
        file.on( 'click', function(e) {
          e.stopPropagation();
        });
        file.trigger('click');
      }
    });

    // Event to change file name after file selection
    $(document).on('change', '.file-group [type="file"]', function(){
      var input = $(this)[0];
      var len = input.files.length;
      var filename = '';

      for (var i = 0; i < len; ++i) {
        filename += input.files.item(i).name + ', ';
      }
      filename = filename.substr(0, filename.length-2);
      $(this).closest('.file-group').find('.file-value').val(filename).text(filename).focus();
    });

    // Update file name for bootstrap custom file upload
    $(document).on('change', '.custom-file-input', function(){
      var filename = $(this).val().split('\\').pop();
      $(this).next('.custom-file-control').attr('data-input-value', filename);
    });
    $('.custom-file-control:not([data-input-value])').attr('data-input-value', 'Choose file...');







    // Combined group
    //
    var form_combined_selector = '.form-type-combine .form-group, .form-type-combine.form-group, .form-type-combine .input-group-input';
    $(document).on('click', form_combined_selector, function(){
      $(this).find('.form-control').focus();
    });
    $(document).on('focusin', form_combined_selector, function(){
      $(this).addClass('focused');
    });
    $(document).on('focusout', form_combined_selector, function(){
      $(this).removeClass('focused');
    });



    // Material input
    //
    $(document).on('focus', '.form-type-material .form-control:not(.bootstrap-select)', function(){
      materialDoFloat($(this));
    });

    $(document).on('focusout', '.form-type-material .form-control:not(.bootstrap-select)', function(){
      if($(this).val() === "") {
        materialNoFloat($(this));
      }
    });


    $(".form-type-material .form-control").each(function(){
      if ( $(this).val().length > 0 ) {
        if ( $(this).is('[data-provide~="selectpicker"]') ) {
          return;
        }
        materialDoFloat($(this));
      }
    });

    // Select picker
    $(document).on('show.bs.select', '.form-type-material [data-provide~="selectpicker"]', function(){
      materialDoFloat($(this));
    });

    $(document).on('hidden.bs.select', '.form-type-material [data-provide~="selectpicker"]', function(){
      if ( $(this).selectpicker('val').length == 0 ) {
        materialNoFloat($(this));
      }
    });

    $(document).on('loaded.bs.select', '.form-type-material [data-provide~="selectpicker"]', function(){
      if ( $(this).selectpicker('val').length > 0 ) {
        materialDoFloat($(this));
      }
    });


    function materialDoFloat(e) {
      if ( e.parent('.input-group-input').length ) {
        e.parent('.input-group-input').addClass('do-float');
      }
      else {
        e.closest('.form-group').addClass("do-float");
      }
    }


    function materialNoFloat(e) {
      if ( e.parent('.input-group-input').length ) {
        e.parent('.input-group-input').removeClass('do-float');
      }
      else {
        e.closest('.form-group').removeClass("do-float");
      }
    }






    // Sticky block
    //
    $(window).on('scroll', function() {

      var window_top = $(window).scrollTop();

      $('[data-provide~="sticker"]').each(function(){
        if ( !$(this).hasDataAttr('original-top') ) {
          $(this).attr('data-original-top', $(this).offset().top);
        }

        var target      = app.getTarget( $(this) ),
            stick_start = $(this).dataAttr('original-top'),
            stick_end   = $(target).offset().top + $(target).height(),
            el_width    = $(this).width(),
            el_top      = 0;


        if ( topbar.isFixed() ) {
          el_top = $('.topbar').height();
        }


        var styles = {
          left: $(this).offset().left,
          width: el_width,
          top: el_top
        }

        if (window_top > stick_start && window_top <= stick_end) {
          if ( !$(this).hasClass('sticker-stick') ) {
            $(this).addClass('sticker-stick').css(styles);
            $(target).css('margin-top', $(this).height());
          }
        }
        else {
          $(this).removeClass('sticker-stick');
          $(target).css('margin-top', 0);
        }
      });

    });



    // Tables
    //

    // Selectall
    $(document).on('change', '[data-provide~="selectall"] thead .custom-checkbox :checkbox', function(){
      var th      = $(this).closest('th'),
          index   = th.closest('tr').children().index(th),
          checked = $(this).prop("checked");
      $(this).closest('table').find('tr td:nth-child('+ (index+1) +') :checkbox').each(function(){
        $(this).prop('checked', checked);
        if ( checked ) {
          $(this).closest('tr').addClass('active');
        }
        else {
          $(this).closest('tr').removeClass('active');
        }
      });
    });


    $(document).on('change', '[data-provide~="selectall"] tbody .custom-checkbox :checkbox', function(){
      if ( $(this).prop("checked") ) {
        $(this).closest('tr').addClass('active');
      }
      else {
        $(this).closest('tr').removeClass('active');
      }
    });


    // Selectable
    $(document).on('click', '.table[data-provide~="selectable"] tbody tr', function(){
      var input = $(this).children('td:nth-child(1)').find('input');
      input.prop('checked', !input.prop("checked"));

      if ( input.prop("checked") ) {
        $(this).addClass('active');
      }
      else {
        $(this).removeClass('active');
      }
    });



    // Media
    //

    // Selectall
    $(document).on('change', '.media-list[data-provide~="selectall"] .media-list-header :checkbox, .media-list[data-provide~="selectall"] .media-list-footer :checkbox', function(){
      var list = $(this).closest('.media-list');
      var checked = $(this).prop("checked");
      $(list).find('.media-list-body .custom-checkbox [type="checkbox"]').each(function(){

        $(this).prop('checked', checked);
        if ( checked ) {
          $(this).closest('.media').addClass('active');
        }
        else {
          $(this).closest('.media').removeClass('active');
        }
      });
    });


    $(document).on('change', '[data-provide~="selectall"] .media .custom-checkbox input', function(){
      if ( $(this).prop("checked") ) {
        $(this).closest('.media').addClass('active');
      }
      else {
        $(this).closest('.media').removeClass('active');
      }
    });

    // TODO:
    // Checkable
    /*
    $(document).on('click', '.media[data-provide~="checkable"], .media-list[data-provide~="checkable"] .media:not(.media-list-header):not(.media-list-footer)', function(){
      var input = $(this).find(':checkbox, :radio');
      input.prop('checked', !input.prop("checked"));

      if ( input.prop("checked") ) {
        $(this).addClass('active');
      }
      else {
        $(this).removeClass('active');
      }
    });
    */

    // Click to select
    $(document).on('click', '.media[data-provide~="selectable"], .media-list[data-provide~="selectable"] .media:not(.media-list-header):not(.media-list-footer)', function(){
      var input = $(this).find('input');
      input.prop('checked', !input.prop("checked"));

      if ( input.prop("checked") ) {
        $(this).addClass('active');
      }
      else {
        $(this).removeClass('active');
      }
    });


    // Search
    $('[data-provide~="media-search"]').on('keyup', function(e) {
      var s       = $(this).val().trim(),
          medias  = $(this).closest('.media-list').find('.media:not(.media-list-header):not(.media-list-footer)');

      if (s === '') {
        medias.show();
      }
      else {
        medias.not(':search(' + s + ')').hide();
        medias.filter(':search(' + s + ')').show();
      }
    });



    // Auto-exapnd textareas
    //
    $(document).on('keydown', '.auto-expand', function(){
      var e = $(this);
      setTimeout(function(){
        e.scrollTop(0).css('height', e.prop('scrollHeight') +'px');
      },0);
    });



    // Pre toggler
    //
    $(document).on('click', '.code-toggler .btn', function(){
      $(this).closest('.code').find('pre').slideToggle();
    });


    // TODO:
    // Media collapsable
    //
    //$(document).on('click', '.media-collapsible [data-toggle="collapse"]', function(e) {
      //e.stopPropagation();
      //$(this).parent('.media-collapsible').children('.collapse').collapse('toggle');
    //});



    // Input range
    //
    $(document).on('change mousemove', '.input-range input', function() {
      $(this).closest('.input-range').find('.value').text($(this).val());
    });






    // Avatar
    //

    // Remove button
    $(document).on('click', '.avatar-pill .close', function() {
      $(this).closest('.avatar').fadeOut(function(){
        $(this).remove();
      });
    });

    // More button
    $(document).on('click', '[data-provide~="more-avatar"]', function(){
      var list = $(this).closest('.avatar-list');

      $(this).fadeOut(function(){
        $(this).remove();

        if ( $(this).hasDataAttr('url') ) {
          $('<div>').load( $(this).data('url'), function(){
            var avatars = $(this).html();
            list.append(avatars);
          });

        }
      });
    });




    // Ripple for flat button
    //
    $(document).on('click', '.btn-flat:not(.no-wave)', function(e){
      var x = e.pageX;
      var y = e.pageY;
      var clickY = y - $(this).offset().top;
      var clickX = x - $(this).offset().left;
      var box = this;

      var setX = parseInt(clickX);
      var setY = parseInt(clickY);
      $(this).find("svg").remove();
      $(this).append('<svg><circle cx="'+setX+'" cy="'+setY+'" r="'+0+'"></circle></svg>');

      var circle = $(box).find("circle");
      circle.animate(
        {
          "r" : $(box).outerWidth()
        },
        {
          duration: 400,
          step: function(val){
            circle.attr("r", val);
          },
          complete: function() {
            circle.fadeOut('fast');
          }
        }
      );
    });




    // Callout
    //
    $(document).on('click', '[data-dismiss="callout"]', function(){
      $(this).closest('.callout').fadeOut(function(){
        $(this).remove();
      });
    });




    // Tabs
    //
    $(document).on('click', '[data-dismiss="tab"]', function(){
      $(this).closest('.nav-item').fadeOut(function(){
        $(this).remove();
      });
    });



    // Rating
    //
    var ratingCheckHandle = function(rating) {
      if ( rating.find('input:checked').length ) {
        rating.attr('data-has-rate', 'true');
      }
      else {
        rating.attr('data-has-rate', 'false');
      }
    }

    $(document).on('click', '.rating-remove', function(){
      $(this).closest('.rating').find('input').prop('checked', false);
      ratingCheckHandle( $(this).closest('.rating') );
    });

    $('.rating').each(function(){
      ratingCheckHandle( $(this) );
    });

    $(document).on('change', '.rating input', function(){
      ratingCheckHandle( $(this).closest('.rating') );
    });




    // Loader
    //
    $(document).on('click', '[data-provide~="loader"]', function(e){
      e.preventDefault();

      var target  = app.getTarget( $(this) );
      var url     = app.getURL( $(this) );

      if ( $(this).hasDataAttr('spinner') ) {
        var spinner = $(this).data('spinner');
        $(target).html(spinner);
      }

      $(target).load(url);
    });






    // Lookup textual
    //
    $(document).on('click', '.lookup-textual .lookup-placeholder', function(){
      $(this).closest('.lookup').find('input').focus();
    });

    $(document).on('focus blur keyup', '.lookup-textual input', function(){
      var placeholder = $(this).closest('.lookup').find('.lookup-placeholder');
      if ( $(this).val() == '' ) {
        placeholder.css('display', 'inline-block');
      }
      else {
        placeholder.css('display', 'none');
      }
    });



    // Fullscreen lookup
    //
    $(document).on('keyup', '.lookup-fullscreen[data-url] .lookup-form input', function(){
      var keyword = $(this).val();
      var lookup = $(this).closest('.lookup-fullscreen');
      var url = lookup.data('url');
      lookup.find('.lookup-results').load(url, {s: keyword});
    });




  }



}(jQuery);


// initialize app
//
+function($) {
  app.init();
  topbar.init();
  sidebar.init();
  topbar_menu.init();
  quickview.init();
  dock.init();
  aside.init();
  lookup.init();

  cards.init();

  app.isReady();

}(jQuery);

