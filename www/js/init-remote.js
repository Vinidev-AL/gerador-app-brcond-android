/*
 BRCondomínio
 App Condômino v3.2.3
    Private License
*/
if (urlQueryString == undefined)
    var urlQueryString = "";
if (!AppMobile && window.location.host != "www.brcondominio.com.br")
    window.location = RemoteURL + "index.html".replace("index.html", AppMobile & indexver > 3 ? "index_app.html" : "index.html") + urlQueryString;
if (window !== window.parent)
    try {
        window.top.location = window.location
    } catch (e) {
        window.parent.location = window.location
    }
if (!window.indexver && indexver == undefined)
    var indexver = 1;
jQuery.loadCachedHtml = function (url, options) {
    options = $.extend(options || {}, {
        cache: true,
        async: false,
        url: url,
        success: function (data) {
            $("body").append(data)
        },
        error: function (xhr, ajaxOptions, error) {
            if (!window.navigator.onLine)
                scop.errRet(false);
            else
                alert(error)
        }
    });
    return jQuery.ajax(options)
}
    ;
jQuery.loadHtml = function (url) {
    url = RemoteURL + url;
    $.loadCachedHtml(url).done(function (script, textStatus) { }).fail(function (jqXHR, textStatus) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert("Erro loadHtml" + url + ": " + textStatus)
    })
}
    ;
function cachedScript2(url) {
    try {
        $("script[src='" + url + "']").remove()
    } catch (e) {
        console.log(e.message)
    }
    try {
        var xhrObj = new XMLHttpRequest;
        url = RemoteURL + url;
        xhrObj.open("GET", url, false);
        xhrObj.send("");
        var se = document.createElement("script");
        se.type = "text/javascript";
        se.text = xhrObj.responseText;
        document.getElementsByTagName("head")[0].appendChild(se)
    } catch (e) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert(e.message)
    }
}
function cachedScript3(url) {
    try {
        $("script[src='" + url + "']").remove()
    } catch (e) {
        console.log(e.message)
    }
    try {
        var xhrObj = new XMLHttpRequest;
        url = RemoteURL + url;
        xhrObj.open("GET", url, false);
        xhrObj.send("");
        var se = document.createElement("script");
        se.type = "module";
        se.text = xhrObj.responseText;
        document.getElementsByTagName("head")[0].appendChild(se)
    } catch (e) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert(e.message)
    }
}
function cachedScript4(url) {
    try {
        $("script[src='" + url + "']").remove()
    } catch (e) {
        console.log(e.message)
    }
    try {
        var xhrObj = new XMLHttpRequest;
        url = url;
        xhrObj.open("GET", url, true);
        xhrObj.send("");
        var se = document.createElement("script");
        se.type = "module";
        se.text = xhrObj.responseText;
        document.getElementsByTagName("head")[0].appendChild(se)
    } catch (e) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert(e.message)
    }
}
function cachedScript5(url) {
    try {
        $("script[src='" + url + "']").remove()
    } catch (e) {
        console.log(e.message)
    }
    try {
        var xhrObj = new XMLHttpRequest;
        url = url;
        xhrObj.open("GET", url, false);
        xhrObj.send("");
        var se = document.createElement("script");
        se.type = "module";
        se.text = xhrObj.responseText;
        document.getElementsByTagName("head")[0].appendChild(se)
    } catch (e) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert(e.message)
    }
}
function cachedCSS(url) {
    try {
        $('link[rel=stylesheet][href~="' + url + '"]').remove()
    } catch (e) {
        console.log(e.message)
    }
    try {
        var xhrObj = new XMLHttpRequest;
        url = RemoteURL + url;
        xhrObj.open("GET", url, false);
        xhrObj.send("");
        var se = document.createElement("style");
        se.type = "text/css";
        se.innerHTML = xhrObj.responseText.replace(/@#RemoteURL#@/g, RemoteURL);
        var ref = document.querySelector("script");
        document.getElementsByTagName("head")[0].appendChild(se)
    } catch (e) {
        if (!window.navigator.onLine)
            scop.errRet(false);
        else
            alert(e.message)
    }
}
if (indexver == 1) {
    $("script[src='js/ng-infinite-scroll.min.js']").remove();
    cachedScript2("js/ng-infinite-scroll.js");
    cachedScript2("js/quotes.js");
    cachedScript2("js/textAngular-rangy.min.js");
    cachedScript2("js/angular-sanitize-3-6-9.min.js");
    cachedScript2("js/textAngular.min.js");
    cachedScript2("js/angular-input-masks-standalone.js");
    cachedScript2("js/photoswipe.js");
    cachedScript2("js/photoswipe-ui-default.js");
    cachedScript2("js/angular-photoswipe.js");
    cachedScript2("js/interact.js");
    cachedScript2("js/ui-bootstrap.min.js");
    cachedScript2("js/bootstrap-colorpicker-module.min.js");
    cachedScript2("js/angular-bootstrap-calendar-tpls.min.js");
    cachedScript2("js/angular-timer-all.min.js");
    cachedScript2("js/chart.min.js");
    cachedScript2("js/angular-chart.min.js");
    cachedScript2("js/ng-file-upload-shim.min.js");
    cachedScript2("js/ng-file-upload.min.js");
    cachedScript2("js/worker.min.js");
    cachedScript2("js/swiper.js");
    cachedScript2("js/angular-ui-swiper.js");
    cachedScript2("js/cropper.js");
    cachedScript2("js/jquery-cropper.js");
    cachedScript2("js/ngDraggable.min.js");
    cachedScript2("js/main.min.js");
    cachedScript2("js/bootstrap_main.min.js");
    cachedScript2("js/daygrid_main.min.js");
    cachedScript2("js/list_main.min.js");
    cachedScript2("js/timegrid_main.min.js");
    cachedScript2("js/calendar-locales-all.min.js");
    cachedScript2("js/moment-timezone-with-data.js");
    cachedScript2("js/ydn.db-is-core-qry.min.js");
    cachedCSS("css/daygrid_main.min.css");
    cachedCSS("css/list_main.min.css");
    cachedCSS("css/main.min.css");
    cachedCSS("css/timegrid_main.min.css");
    cachedCSS("css/textAngular.css");
    cachedCSS("css/bootstrap-colorpicker.min.css");
    cachedCSS("css/cropper.css");
    cachedCSS("css/angular-bootstrap-calendar.min.css");
    $('link[rel=stylesheet][href~="css/material-icons.css"]').remove();
    cachedCSS("css/material-icons_remote.css");
    cachedCSS("css/icofont.min.css");
    cachedCSS("css/swiper.css");
    cachedCSS("index.tpl.css");
    cachedScript2("js/qrcode.min.js");
    cachedCSS("css/textAngular.css");
    cachedScript2("js/textAngular-rangy.min.js");
    cachedScript2("js/textAngular.min.js");
    cachedCSS("css/angular-moment-picker.min.css");
    cachedScript2("js/angular-moment-picker.min.js");
    cachedScript2("js/reg_log.js");
    cachedScript2("js/decode.js");
    cachedScript2("js/signature.js");
    cachedScript2("js/signature_pad.min.js");
    $(".header-action.bg-white")[0].replaceWith("");
    document.getElementsByClassName("container-fluid")[1].style.paddingLeft = 0;
    document.getElementsByClassName("container-fluid")[1].style.paddingRight = 0;
    $(".spinner").attr("style", "z-index: 995;");
    $("main").prepend('<div class="spinnerLoader" ng-hide="hideLoaderMain" style="z-index: 996;"><div class="bounce1"></div><div class="bounce2"></div><div class="bounce3"></div></div>');
    $(".topbar-btns .dropdown-menu-right .dropdown-item").first().removeAttr("ui-sref")[0];
    $(".topbar-btns .dropdown-menu-right .dropdown-item").first().removeAttr("ui-sref-active")[0];
    $(".topbar-btns .dropdown-menu-right .dropdown-item").first().attr("ng-click", "busy=true;hideLoaderMain=false;hide=true;hideMenu();load_sidebar(editarCadastro);remove_style_persistente_sidebar();")[0]
}
if (indexver == 2) {
    $("script[src='js/ng-infinite-scroll.min.js']").remove();
    cachedScript2("js/ng-infinite-scroll.js");
    cachedScript2("js/quotes.js");
    cachedScript2("js/cropper.js");
    cachedScript2("js/qrcode.min.js");
    cachedCSS("css/textAngular.css");
    cachedScript2("js/textAngular-rangy.min.js");
    cachedScript2("js/textAngular.min.js");
    cachedCSS("css/angular-moment-picker.min.css");
    cachedScript2("js/angular-moment-picker.min.js");
    cachedScript2("js/reg_log.js");
    cachedScript2("js/decode.js");
    cachedScript2("js/signature.js");
    cachedScript2("js/signature_pad.min.js")
}
angular.element(document.getElementsByClassName("container-fluid")[1]).css({
    "margin-bottom": "-20px"
});
$.loadHtml("index_extra.html");
if (AppMobile) {
    $("header.topbar").attr("ng-class", "AppMobile == false ? 'topbar-desktop' : 'topbar-mobile'");
    $(".spinnerLoader").attr("style", "z-index: 9999 !important;")
} else if (/ipad|iphone|ipod/i.test(window.navigator.userAgent) || /Android/i.test(window.navigator.userAgent)) {
    $("header.topbar").attr("ng-class", "AppMobile == false ? 'topbar-desktop down_template_download' : 'topbar-mobile'");
    $("body").addClass("down_template_download")
} else {
    $("#topbar_downloadApp").addClass("hiden");
    $("header.topbar").attr("ng-class", "AppMobile == false ? 'topbar-desktop' : 'topbar-mobile'")
}
if (!AppMobile)
    ; angular.element(document.getElementsByClassName("dropdown-item")[0]).remove();
angular.element(document.getElementsByClassName("dropdown-divider")[0]).before(`\n    <a class="dropdown-item" style="cursor: pointer;" ng-click="hide=true;hideMenu();load_place('cadastro_edt', 'cadastro/cadastro_editar.html', 8);remove_style_persistente_sidebar();" >\n        <i class="ti-receipt"></i>\n        Cadastro\n    </a>\n`);
angular.element(document.getElementsByClassName("dropdown-item")[1]).remove();
angular.element(document.getElementsByClassName("dropdown-divider")[1]).before(`\n    <a class="dropdown-item" style="cursor: pointer;" ng-click="load_place('trocar_unidade', 'troca_unidade.html', 0); hideMenu(); cleanDados();" >\n        <i class="ti-receipt"></i>\n        Trocar de Unidade\n    </a>\n`);
angular.element(document.getElementsByClassName("dropdown-item")[2]).remove();
angular.element(document.getElementsByClassName("dropdown-divider")[2]).before(`\n    <a class="dropdown-item" style="cursor: pointer;" ng-click="load_place('trocar_senha', 'troca_senha.html', 0)" >\n        <i class="ti-key"></i>\n        Alterar senha\n    </a>\n`);
angular.element(document.getElementsByClassName("ti-receipt")[1]).append("<i class='fas fa-exchange-alt' style='margin-right: -5px; font-size: 18px;'></i>");
$(".ti-power-off").append("<i class='fas fa-sign-out-alt' style='margin-right: -5px; font-size: 18px;'></i>");
$(".ti-key").append("<i class='fas fa-key' style='margin-right: -5px; font-size: 18px;'></i>");
angular.element(document.getElementsByClassName("ti-receipt")[0]).append("<i class='fas fa-edit' style='margin-right: -5px; font-size: 18px;'></i>");
angular.element(document.getElementsByClassName("avatar")[0]).remove();
var controleTranslate = false;
$("li.dropdown").on("shown.bs.dropdown", function (evento) {
    evento.preventDefault();
    if ($('input[type="radio"]:checked + section'))
        $('input[type="radio"]:checked + section').css("transform", "none")
});
$("li.dropdown").on("hidden.bs.dropdown", function (evento) {
    evento.preventDefault();
    if ($('input[type="radio"]:checked + section') && controleTranslate == false)
        $('input[type="radio"]:checked + section').css("transform", "translate3d(0,0,10px)")
});
$(".topbar-left").on("click", function (evento) {
    controleTranslate = true;
    evento.preventDefault();
    if ($('input[type="radio"]:checked + section'))
        $('input[type="radio"]:checked + section').css("transform", "none")
});
document.querySelector(`#AppController > main > div:nth-child(3) > header > div > div.media.align-items-end.bg-white.opacity-80.h-90px`).style.setProperty("height", "unset", "important");
document.querySelector(`#AppController > main > div:nth-child(3) > header > div > div.media.align-items-end.bg-white.opacity-80.h-90px`).style.setProperty("align-self", "self-start", "important");
window.dataLayer = window.dataLayer || [];
function gtag() {
    dataLayer.push(arguments)
}
gtag("js", new Date);
gtag("config", "G-S4S147PXF3");
function tratarJSON(obj, text) {
    var str = JSON.stringify(obj);
    window.alert(str + " " + text)
}
var app = angular.module("app-WebApp", ["chart.js", "timer", "ngLocale", "ui.router", "infinite-scroll", "ngAnimate", "ui.mask", "ui.utils.masks", "ui.bootstrap.datetimepicker", "rzModule", "tb-color-picker", "ui.bootstrap", "mwl.calendar", "colorpicker.module", "ngPhotoswipe", "ngFileUpload", "ui.swiper", "ngSanitize", "ngDraggable", "textAngular", "moment-picker", "reg-log", "signature"]);
var dbCrypto = "";
var dbCryptoDTL = "";
var menuID = "";
var tpverjs = "OK";
var dbCryptoUP = "";
var dbCryptoINS = "";
var dbLogOut = "";
var dbTrocaUnidade = "";
var dbTrocaSenha = "";
var dbErroJs = "";
var dbRegRating = "";
var dbEncaminhaBrc2 = "";
var items;
var detalhes;
var filterComp;
var locapa = "";
var basedir = "";
var transfere = "";
var myVarScrollbackToTop = "";
var androidTesta = "";
var arquivosPastaTransferencia = [];
$(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
        clearTimeout(myVarScrollbackToTop);
        $(".alignIcon").addClass("display").fadeIn();
        myVarScrollbackToTop = setTimeout(function () {
            $(".alignIcon").removeClass("display").fadeOut()
        }, 3E3)
    } else
        $(".alignIcon").removeClass("display").fadeOut()
});
function backToTop() {
    $("html, body").animate({
        scrollTop: 0
    }, 800)
}
function onBackKeyDown() {
    $("html, body").animate({
        scrollTop: 0
    }, 800)
}
if (AppMobile)
    document.addEventListener("deviceready", onDeviceReady, false);
function ReplaceFile(baseFileURI, destPathName, documentsPath, resolve, reject) {
    window.resolveLocalFileSystemURL(documentsPath, function (dir) {
        dir.getFile(destPathName, {
            create: false
        }, function (fileEntry) {
            fileEntry.remove(function (file) {
                console.log("Existente, copiando1...");
                copyFile(baseFileURI, destPathName, documentsPath, resolve, reject)
            }, function (error) {
                console.log("erro ao remover arquivo: " + error.code);
                reject()
            }, function () {
                console.log("Existente, copiando2...");
                copyFile(baseFileURI, destPathName, documentsPath, resolve, reject)
            })
        }, function (error) {
            console.log("Inexistente, copiando...");
            copyFile(baseFileURI, destPathName, documentsPath, resolve, reject)
        })
    }, function () {
        console.log("erro localizar: " + documentsPath);
        reject()
    })
}
function generateUUID() {
    return ([1E7] + -1E3 + -4E3 + -8E3 + -1E11).replace(/[018]/g, (c) => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16))
}
function saveAsImageFile(content, resolve, reject) {
    let DataBlob = content;
    window.resolveLocalFileSystemURL(transfere, (dir) => {
        dir.getFile(DataBlob.name, {
            create: true
        }, (file) => {
            file.createWriter((fileWriter) => {
                fileWriter.onerror = (e) => {
                    console.log(e.error);
                    reject()
                }
                    ;
                fileWriter.onwrite = () => {
                    DataBlob.localURL = file.nativeURL.replace(/^cdvfile/, "file");
                    let objTemp = {};
                    let inicio = DataBlob.name.indexOf("_");
                    let fim = DataBlob.name.length;
                    objTemp.name = DataBlob.name.substr(inicio + 1, fim);
                    objTemp.localURL = file.nativeURL.replace(/^cdvfile/, "file");
                    objTemp.hShare = DataBlob.name.substr(0, inicio);
                    objTemp.type = DataBlob.type;
                    objTemp.eblob = false;
                    objTemp.compartilhadoRec = true;
                    scop.arquivosPastaTransferencia.push(objTemp);
                    scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                    resolve()
                }
                    ;
                fileWriter.seek(fileWriter.length);
                fileWriter.write(DataBlob)
            }
                , (error) => {
                    console.log("Não foi possível achar o diretório...Error: " + error.error);
                    reject()
                }
            )
        }
        )
    }
    )
}
function resizeImage(reader, arq, funcao, ratio, resolve, reject) {
    let resizeImage = new Image;
    let offScreenCanvas = document.createElement("canvas");
    resizeImage.src = reader.result;
    resizeImage.onload = () => {
        let w = Math.floor(resizeImage.naturalWidth * ratio);
        let h = Math.floor(resizeImage.naturalHeight * ratio);
        offScreenCanvas.width = w;
        offScreenCanvas.height = h;
        offScreenCanvas.getContext("2d").drawImage(resizeImage, 0, 0, w, h);
        offScreenCanvas.toBlob(function (blobNew) {
            if (blobNew === null)
                $scope.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
            blobNew.lastModifiedDate = (new Date).getTime();
            blobNew.name = (new Date).getTime() + "_foto_" + generateUUID() + ".jpeg";
            blobNew.size = arq.size;
            blobNew.type = arq.type;
            if (blobNew.size > 3E5) {
                let obj = {};
                obj.result = offScreenCanvas.toDataURL("image/jpeg", .8);
                funcao(obj, blobNew, funcao, ratio, resolve, reject)
            } else {
                removerDepoisAjuste(arq.name);
                saveAsImageFile(blobNew, resolve, reject)
            }
        }, "image/jpeg", .8)
    }
}
function removerDepoisAjuste(filename) {
    window.resolveLocalFileSystemURL(transfere, function (fileEntry) {
        fileEntry.getFile(filename, {
            create: true
        }, (file) => {
            file.remove(function (success) { }, function (error) {
                console.log(error, "error")
            })
        }
        )
    })
}
function listDir(path) {
    window.resolveLocalFileSystemURL(path, function (fileSystem) {
        var reader = fileSystem.createReader();
        reader.readEntries(function (entries) { }, function (err) {
            console.log(err)
        })
    }, function (err) {
        console.log(err)
    })
}
function preparaDirTrans(item, resolve, reject) {
    try {
        if (!window.cordova || !cordova.openwith || typeof cordova.openwith.load !== "function")
            return reject(new Error("Plugin 'cordova.openwith' não encontrado."));
        if (!window.resolveLocalFileSystemURL)
            return reject(new Error("Plugin 'cordova-plugin-file' não encontrado."));
        cordova.openwith.load(item, function (data, loadedItem) {
            try {
                const blobData = scop.b64toBlob(loadedItem.base64, loadedItem.type, 512);
                window.resolveLocalFileSystemURL(transfere, function (dirEntry) {
                    dirEntry.getFile(loadedItem.name, {
                        create: true,
                        exclusive: false
                    }, function (fileEntry) {
                        if (!fileEntry)
                            return reject(new Error("O 'fileEntry' retornado é nulo ou inválido."));
                        salvarArquivo(fileEntry, blobData, resolve, reject)
                    }, function (error) {
                        console.error("Erro ao obter o arquivo (getFile):", error);
                        reject(error)
                    })
                }, function (error) {
                    console.error("Erro ao resolver o diretório (resolveLocalFileSystemURL):", error);
                    reject(error)
                })
            } catch (innerError) {
                console.error("Erro ao processar os dados do arquivo:", innerError);
                reject(innerError)
            }
        }, function (error) {
            console.error("Erro ao carregar o arquivo com 'cordova.openwith.load':", error);
            reject(error)
        })
    } catch (outerError) {
        console.error("Erro geral na função preparaDirTrans:", outerError);
        reject(outerError)
    }
}
function salvarArquivo(fileEntry, data, resolve, reject) {
    try {
        if (!fileEntry)
            return reject(new Error("O 'fileEntry' fornecido é nulo ou inválido."));
        if (!data)
            return reject(new Error("Nenhum dado (data) foi fornecido para salvar."));
        fileEntry.createWriter(function (fileWriter) {
            fileWriter.onwriteend = function () {
                console.info("Arquivo salvo com sucesso. Lendo para confirmação...");
                lerArquivo(fileEntry, resolve, reject)
            }
                ;
            fileWriter.onerror = function (error) {
                console.error("Erro durante a escrita do arquivo:", error);
                reject(error)
            }
                ;
            fileWriter.write(data)
        }, function (error) {
            console.error("Não foi possível criar o FileWriter:", error);
            reject(error)
        })
    } catch (error) {
        console.error("Erro inesperado na função salvarArquivo:", error);
        reject(error)
    }
}
function lerArquivo(fileEntry, resolve, reject) {
    fileEntry.file(function (file) {
        let reader = new FileReader;
        reader.onloadend = function () {
            let re_arquivo = /.png$|.jpeg$|.jpg$|.gif$/;
            let re_pdf = /.pdf$/;
            if (re_arquivo.test(file.type)) {
                let objTemp = {};
                let inicio = file.name.indexOf("_");
                objTemp.name = file.name;
                objTemp.localURL = file.localURL.replace(/(www.brcondominio.com.br)/, "localhost");
                objTemp.hShare = Number(file.name.substr(0, inicio));
                objTemp.type = file.type;
                objTemp.eblob = false;
                objTemp.compartilhadoRec = true;
                scop.arquivosPastaTransferencia.push(objTemp);
                scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                resolve()
            } else if (re_pdf.test(file.type)) {
                if (file.size > 15E6) {
                    removerDepoisAjuste(file.name);
                    scop.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                    return
                }
                let objTemp = {};
                let inicio = file.name.indexOf("_");
                objTemp.name = file.name;
                objTemp.localURL = file.localURL.replace(/(www.brcondominio.com.br)/, "localhost");
                objTemp.hShare = Number(file.name.substr(0, inicio));
                objTemp.type = file.type;
                objTemp.eblob = false;
                objTemp.compartilhadoRec = true;
                scop.arquivosPastaTransferencia.push(objTemp);
                scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                resolve()
            } else {
                if (file.size > 2E6) {
                    removerDepoisAjuste(file.name);
                    scop.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                    return
                }
                let objTemp = {};
                let inicio = file.name.indexOf("_");
                objTemp.name = file.name;
                objTemp.localURL = file.localURL.replace(/(www.brcondominio.com.br)/, "localhost");
                objTemp.hShare = Number(file.name.substr(0, inicio));
                objTemp.type = file.type;
                objTemp.eblob = false;
                objTemp.compartilhadoRec = true;
                scop.arquivosPastaTransferencia.push(objTemp);
                scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                resolve()
            }
        }
            ;
        reader.readAsText(file)
    }, function (e) {
        reject(e)
    })
}
function copyFile(baseFileURI, destPathName, documentsPath, resolve, reject) {
    window.resolveLocalFileSystemURL(documentsPath, function (dir) {
        window.resolveLocalFileSystemURL(baseFileURI, function (file2) {
            let nameArq = (new Date).getTime() + "_" + destPathName;
            file2.copyTo(dir, nameArq, function (file) {
                file.file(function (arq) {
                    let re_arquivo = /.png$|.jpeg$|.jpg$|.gif$/;
                    let re_pdf = /.pdf$/;
                    if (re_arquivo.test(arq.type)) {
                        let objTemp = {};
                        let inicio = arq.name.indexOf("_");
                        objTemp.name = arq.name;
                        objTemp.localURL = file.nativeURL.replace(/^cdvfile/, "file");
                        objTemp.hShare = Number(arq.name.substr(0, inicio));
                        objTemp.type = arq.type;
                        objTemp.eblob = false;
                        objTemp.compartilhadoRec = true;
                        scop.arquivosPastaTransferencia.push(objTemp);
                        scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                        makeACopy(file.nativeURL, arq.name);
                        resolve()
                    } else if (re_pdf.test(arq.type)) {
                        if (arq.size > 15E6) {
                            removerDepoisAjuste(arq.name);
                            scop.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                            return
                        }
                        let objTemp = {};
                        let inicio = arq.name.indexOf("_");
                        objTemp.name = arq.name;
                        objTemp.localURL = arq.localURL.replace(/^cdvfile/, "file");
                        objTemp.hShare = Number(arq.name.substr(0, inicio));
                        objTemp.type = arq.type;
                        objTemp.eblob = false;
                        objTemp.compartilhadoRec = true;
                        scop.arquivosPastaTransferencia.push(objTemp);
                        scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                        resolve()
                    } else {
                        if (arq.size > 2E6) {
                            removerDepoisAjuste(arq.name);
                            scop.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                            return
                        }
                        let objTemp = {};
                        let inicio = arq.name.indexOf("_");
                        objTemp.name = arq.name;
                        objTemp.localURL = arq.localURL.replace(/^cdvfile/, "file");
                        objTemp.hShare = Number(arq.name.substr(0, inicio));
                        objTemp.type = arq.type;
                        objTemp.eblob = false;
                        objTemp.compartilhadoRec = true;
                        scop.arquivosPastaTransferencia.push(objTemp);
                        scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                        resolve()
                    }
                })
            }, function (err) {
                console.log("erro na copia");
                reject()
            })
        }, function (err) {
            console.log("falha! arquivo nao localizado na origem");
            reject()
        })
    }, function (error) {
        console.log("erro ao localizar diretorio destino: " + error.code);
        reject()
    })
}
function genNomeArquivo(mime) {
    let nome = "";
    switch (mime) {
        case "pdf":
            nome = `arquivo_${generateUUID()}.pdf`;
            break;
        case "jpeg":
            nome = `arquivo_${generateUUID()}.jpeg`;
            break;
        case "jpg":
            nome = `arquivo_${generateUUID()}.jpg`;
            break;
        case "gif":
            nome = `arquivo_${generateUUID()}.gif`;
            break;
        case "png":
            nome = `arquivo_${generateUUID()}.png`;
            break;
        case "vnd.ms-excel":
            nome = `arquivo_${generateUUID()}.xls`;
            break;
        case "vnd.openxmlformats-officedocument.spreadsheetml.sheet":
            nome = `arquivo_${generateUUID()}.xlsx`;
            break;
        case "vnd.oasis.opendocument.spreadsheet":
            nome = `arquivo_${generateUUID()}.ods`;
            break;
        case "vnd.oasis.opendocument.text":
            nome = `arquivo_${generateUUID()}.odt`;
            break;
        case "vnd.openxmlformats-officedocument.wordprocessingml.document":
            nome = `arquivo_${generateUUID()}.docx`;
            break;
        case "msword":
            nome = `arquivo_${generateUUID()}.doc`;
            break;
        default:
            throw new Error("Não existe arquivo com tal extensão.");
    }
    return nome
}
function setupOpenwith() {
    cordova.openwith.setVerbosity(cordova.openwith.DEBUG);
    cordova.openwith.init(initSuccess, initError);
    function initSuccess() {
        scop.renderModalPastaTransfere()
    }
    function initError(err) {
        console.log("OpenWith init failed: " + err)
    }
    cordova.openwith.addHandler(myHandler);
    function alertDismissed() { }
    function moveTempiOS(item, resolve, reject) {
        window.resolveLocalFileSystemURL(locapatmp + item.name, function (arquivoDestino) {
            arquivoDestino.remove(function () { }, function (error) {
                console.log("Erro Arquivo existente não apagado.", error);
                reject()
            })
        }, function () {
            console.log("Arquivo de destino não encontrado");
            reject()
        });
        window.resolveLocalFileSystemURL(item.data, function (arquivOrigem) {
            window.resolveLocalFileSystemURL(locapatmp.substr(0, locapatmp.length - locapatmp.substr(locapatmp.lastIndexOf("/") + 1).length), function (dirDestino) {
                arquivOrigem.copyTo(dirDestino, item.name, function (res) {
                    resolve()
                }, function (error) {
                    console.log("Erro ao copiar: ", error);
                    reject()
                })
            }, function () {
                console.log("Diretorio destino não encontrado");
                reject()
            })
        }, function () {
            console.log("Arquivo origem não encontrado");
            reject()
        });
        resolve()
    }
    async function myHandler(intent) {
        console.log("  text: " + intent.text);
        let texto = "";
        function esperaOpenWith() {
            if (scop !== undefined)
                angular.element(function () {
                    scop.importacao_arq_diretorio = true;
                    scop.$apply();
                    scop.abertura_modal_diretorio_transferencia()
                })
        }
        function convertFileUrl(fileUrl) {
            return new Promise((resolve, reject) => {
                if (cordova.file && typeof cordova.file.convertLocalFileSystemURL === "function")
                    try {
                        const fileEntry = cordova.file.convertLocalFileSystemURL(fileUrl);
                        resolve(fileEntry)
                    } catch (err) {
                        reject(err)
                    }
                else
                    window.resolveLocalFileSystemURL(fileUrl, function (fileEntry) {
                        resolve(fileEntry)
                    }, function (err) {
                        reject(err)
                    })
            }
            )
        }
        let chainPromises = [];
        for (var i = 0; i < intent.items.length; ++i) {
            var item = intent.items[i];
            console.log("  uti: ", item.uti);
            console.log("  uri: ", item.uri);
            console.log("  type: ", item.type);
            console.log("  data: ", item.data);
            console.log("  text: ", item.text);
            console.log("  name: ", item.name);
            console.log("  utis: ", item.utis);
            let mimeRegex = /(.+\/)(pdf|jpeg|jpg|gif|png|msword|vnd.ms-excel|vnd.openxmlformats-officedocument.spreadsheetml.sheet|vnd.oasis.opendocument.spreadsheet|vnd.oasis.opendocument.text|vnd.openxmlformats-officedocument.wordprocessingml.document)$/;
            if (!item.type.match(mimeRegex))
                scop.mensagemDeErroEmModal("Este formato de arquivo não é suportado. Caso seja um link você pode utilizar o recurso de cortar e colar.");
            if (device.platform == "Android") {
                item.data = item.uri;
                if (typeof item.path == "undefined")
                    if (item.type.match(mimeRegex) && item.type.match(mimeRegex)[2])
                        item.name = genNomeArquivo(item.type.match(mimeRegex)[2]);
                    else
                        throw new Error("A extensão do arquivo é inexistente.");
                else
                    item.name = item.path.substr(item.path.lastIndexOf("/") + 1)
            } else if (device.platform == "iOS")
                if (indexver > 5)
                    item.data = await convertFileUrl(item.fileUrl);
                else
                    item.data = item.fileUrl;
            let re_arquivo = /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/;
            let fezCopia = " (não copiado)";
            if (item.type.match(mimeRegex)) {
                chainPromises[i] = new Promise(function (resolve, reject) {
                    try {
                        if (i === 0) {
                            for (index in scop.arquivosPastaTransferencia)
                                scop.arquivosPastaTransferencia[index].compartilhadoRec = false;
                            angular.element("#modal_diretorio_arquivos").modal("hide");
                            scop.$watch("elemSidebar", function (novo, velho) {
                                if (typeof novo !== "undefined")
                                    scop.elemSidebarCarrefou = true
                            })
                        }
                        console.log("transfere: ", transfere);
                        console.log("item.data: ", item.data);
                        if (indexver > 3 && indexver != 5)
                            preparaDirTrans(item, resolve, reject);
                        else
                            copyFile(item.data, item.name, transfere, resolve, reject)
                    } catch (error) {
                        console.log(error);
                        reject(error)
                    }
                }
                );
                fezCopia = " (copiado)"
            }
            texto = texto + item.name + fezCopia + "\n"
        }
        if (intent.items.length > 0)
            Promise.all(chainPromises).then(function () {
                if (typeof scop.elemSidebar === "undefined")
                    scop.$watch("elemSidebar", function (novo, velho) {
                        if (typeof novo !== "undefined")
                            esperaOpenWith()
                    });
                else
                    esperaOpenWith()
            }).catch(function (err) {
                console.error("@@@dentro do myHandler", err);
                scop.mensagemDeErroEmModal("Não foi possível enviar o arquivo. Certifique que o mesmo não esteja corrompido.")
            })
    }
}
function LimpaDirFiles() {
    window.resolveLocalFileSystemURL(locapa, function (dir) {
        var reader = dir.createReader();
        reader.readEntries(function (entries) {
            for (i = 0; i < entries.length; i++)
                entries[i].remove()
        }, function (err) {
            alert(err.message)
        })
    }, function (err) {
        console.log("Erro locapa: ", err, "-", locapa)
    })
}
function LimpaTmpFiles() {
    if (device.platform === "iOS")
        window.resolveLocalFileSystemURL(cordova.file.tempDirectory, function (dir) {
            var reader = dir.createReader();
            reader.readEntries(function (entries) {
                for (i = 0; i < entries.length; i++)
                    entries[i].remove()
            }, function (err) {
                alert(err.message)
            })
        }, function (err) {
            console.log("Erro locapa: ", err, "-", locapa)
        })
}
function VerificaOpenwith() {
    try {
        if (typeof plugins["cordova-plugin-openwith"] === "undefined" && typeof plugins["cc.fovea.cordova.openwith"] === "undefined")
            console.log("Não foi detectado plugin de OpenWith Importacao.");
        else
            setupOpenwith()
    } catch (ev) {
        alert(ev.message)
    }
}
function makeACopy(uri, destPathName) {
    if (device.platform !== "iOS")
        return;
    window.resolveLocalFileSystemURL(locapaimg.substr(0, locapaimg.length - locapaimg.substr(locapaimg.lastIndexOf("/") + 1).length), function (dir) {
        window.resolveLocalFileSystemURL(locapaimg + destPathName, function (file) {
            file.remove()
        }, function (err) { });
        window.resolveLocalFileSystemURL(uri, function (file) {
            file.copyTo(dir, destPathName, function (res) {
                let idx = scop.arquivosPastaTransferencia.findIndex((elem) => elem.name === destPathName);
                scop.arquivosPastaTransferencia[idx].localURL = res.nativeURL
            }, function (err) {
                console.log("makeCopy copy erro: ", err)
            })
        }, function () {
            console.log("Arquivo não encontrado...")
        })
    }, function () {
        console.log("LocapaDir não encontrado...")
    })
}
function LimpaDirFilesTrans() {
    var adayold = new Date;
    adayold.setDate(adayold.getDate() - 1);
    adayold = adayold.getTime();
    window.resolveLocalFileSystemURL(transfere.substr(0, transfere.length - transfere.substr(transfere.lastIndexOf("/") + 1).length), function (dir) {
        var reader = dir.createReader();
        reader.readEntries(function (entries) {
            for (entry of entries)
                dir.getFile(entry.name, {
                    create: false
                }, function (file) {
                    let inicio = file.name.indexOf("_");
                    if (file.name.substr(0, inicio) < adayold)
                        entry.remove();
                    else {
                        let objTemp = {};
                        objTemp.name = file.name;
                        objTemp.localURL = file.nativeURL.replace(/^cdvfile/, "file");
                        objTemp.hShare = Number(file.name.substr(0, inicio));
                        objTemp.type = file.type;
                        objTemp.eblob = false;
                        objTemp.compartilhadoRec = false;
                        scop.arquivosPastaTransferencia.push(objTemp);
                        scop.arquivosPastaTransferencia.sort((arq1, arq2) => arq1.hShare < arq2.hShare ? 1 : arq2.hShare < arq1.hShare ? -1 : 0);
                        makeACopy(file.nativeURL, file.name)
                    }
                }, function (err) {
                    console.log("Erro Arquivo não foi copiado: ", err, "-", transfere)
                });
            VerificaOpenwith()
        }, function (err) {
            alert(err.message)
        })
    }, function (err) {
        console.log("Erro transfere: ", err, "-", transfere)
    })
}
function LimpaDir() {
    window.resolveLocalFileSystemURL(basedir + "transfere/", function (saida) {
        transfere = basedir + "transfere/";
        LimpaDirFilesTrans()
    }, function () {
        window.resolveLocalFileSystemURL(basedir, function (fileSystem) {
            dataDir = fileSystem.getDirectory("transfere", {
                create: true
            });
            transfere = basedir + "transfere/"
        }, function () {
            console.log("Erro ao localizar diretorio transfere")
        })
    });
    window.resolveLocalFileSystemURL(basedir + "arquivos/", function (saida) {
        locapa = basedir + "arquivos/";
        LimpaDirFiles()
    }, function () {
        window.resolveLocalFileSystemURL(basedir, function (fileSystem) {
            dataDir = fileSystem.getDirectory("arquivos", {
                create: true
            });
            locapa = basedir + "arquivos/"
        }, function () {
            console.log("Erro ao localizar diretorio locapa")
        })
    })
}
function refazerDiretorio() {
    function principal(dir) {
        if (dir.isFile)
            dir.getFile("arquivos", {
                create: false
            }, principalEntradaArq);
        else
            console.log('Sem problemas com a pasta "arquivos"')
    }
    function principalEntradaArq(fileEntry) {
        fileEntry.remove(removeArquivo, principalError)
    }
    function removeArquivo(file) {
        console.log("Removeu o arquivo...")
    }
    function principalError(error) {
        throw new Error(`O código do erro é ${error.code}`);
    }
    if (AppMobile)
        window.resolveLocalFileSystemURL(basedir + "/arquivos", principal, principalError)
}
function createPushTable() {
    pushdb.transaction(function (tx) {
        tx.executeSql("create table MSGS (date DATETIME, title TEXT, message TEXT, read BOOLEAN)", [], function (transaction, result) { }, function (transaction, error) {
            console.log(error)
        })
    }, transError, transSuccess)
}
function insertPushRecords() {
    let req = {};
    req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only("47543785348"));
    req.done(function (count) {
        if (count == 0) {
            var dbdata = {
                "date": Date.now(),
                "title": `Condomínio do projeto Condomínio - Dedetização 18/02/2021 20:45`,
                "message": `\n                        <div style="margin-top: 30px;">\n                            <div class="organizacao-item">       \n                            \x3c!-- TIPO DE COMUNICADO --\x3e\n                                <div class="organizacao-icone">\n                                    <div class="margin-icone">\n                                        <i class="fas fa-layer-group" style="font-size: 20px;"></i>\n                                    </div>\n                                    <span> Falta de água </span>\n                                </div>\n                            \n                            \n                            \n                                \x3c!-- DATA --\x3e\n                                <div class="organizacao-icone">\n                                    <div class="margin-icone">\n                                        <div class="fas fa-calendar-alt" style="font-size: 20px;"></div>\n                                    </div>\n                                    <span> 24/02/2021 </span>\n                                </div>\n                            \n                            \n                            \n                                \x3c!-- HOR�?RIOS --\x3e\n                                <div class="organizacao-hora">\n                                    <div class="organizacao-icone" style="margin-right: 20px;">\n                                        <div class="margin-icone">\n                                            <div class="fas fa-clock" style="font-size: 20px;"></div>\n                                        </div>\n                                        <div style="margin-right: 15px;">\n                                            <span>Início:</span>\n                                            <span>20:40 </span>\n                                        </div>\n                                    </div>\n                                    <div class="organizacao-icone">\n                                        <div class="margin-icone">\n                                            <div class="fas fa-clock" style="font-size: 20px;"></div>\n                                        </div>\n                                        <div style="margin-right: 15px;">\n                                            <span>Duração:</span>\n                                            <span>2 hora(s)  </span>\n                                        </div>\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n\n                        `,
                "read": 0,
                "message_id": "47543785348",
                "email": "",
                "area": "13",
                "area_local": "42",
                "area_id": "110"
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB: ", e)
            })
        }
        console.log(count)
    });
    req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only("47543785349"));
    req.done(function (count) {
        if (count == 0) {
            var dbdata = {
                "date": Date.now(),
                "title": "Condomínio Varanda para o Mar II - Boleto 10/11/2020",
                "message": "Unidade: 109<br>Vencimento Boleto: 10/11/2020<br>Pessoa: João da Silva Sauro<br>Valor: R$ 2.345,00",
                "read": 0,
                "message_id": "47543785349",
                "email": "",
                "area": "18",
                "area_local": "42",
                "area_id": "3380177"
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB: ", e)
            }).done(function () {
                pushAngular()
            })
        }
        console.log(count)
    });
    req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only("47543785340"));
    req.done(function (count) {
        if (count == 0) {
            var dbdata = {
                "date": Date.now(),
                "title": "TESTE MSG HTML",
                "message": `\n                            <div>\n                                <div>\n                                    <i class="fas fa-bullhorn"></i> Falta de Luz/água/gás\n                                </div>\n                                <div>\n                                    <i class="fas fa-building"></i> Condomínio:\n                                </div>\n                                <div>\n                                    <i class="fas fa-calendar-alt"></i> Data e Duração:\n                                    <div>\n                                        Início:\n                                    </div>\n                                    <div>\n                                        Duração:\n                                    </div>\n                                </div>\n                            </div>\n                        `,
                "read": 0,
                "message_id": "47543785340",
                "email": "",
                "area": "5",
                "area_local": "74828",
                "area_id": "1000",
                "sync_id": 14
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB: ", e)
            }).done(function () {
                pushAngular()
            })
        }
        console.log(count)
    });
    req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only("47543785338"));
    req.done(function (count) {
        if (count == 0) {
            var dbdata = {
                "date": Date.now(),
                "title": "MFM Titulo Mensagem 1",
                "message": "Mensagem 1 texte que pode vir a ser extenso mas que nem sempre tem esta característica",
                "read": 0,
                "message_id": "47543785338",
                "email": "mfmbsb@hotmail.com",
                "area": "",
                "area_local": "",
                "area_id": ""
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB: ", e)
            })
        }
        console.log(count)
    });
    req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only("47543785339"));
    req.done(function (count) {
        if (count == 0) {
            var dbdata = {
                "date": Date.now(),
                "title": "MFM Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2;Titulo Mensagem 2",
                "message": "Eu não de repolho e motivo será retratado...Eu não de repolho e motivo será retratado...Eu não de repolho e motivo será retratado...Eu não de repolho e motivo será retratado...Eu não de repolho e motivo será retratado...",
                "read": 0,
                "message_id": "47543785339",
                "email": "mfmbsb@hotmail.com",
                "area": "",
                "area_local": "",
                "area_id": ""
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB: ", e)
            }).done(function () {
                pushAngular()
            })
        }
        console.log(count)
    });
    setTimeout(function () {
        pushAngular()
    }, 1E3)
}
function deletePushRecord(rec) {
    if (scop && pushidb)
        pushidb.remove("MSGS", rec).done(function (s) {
            let idx = scop.pushmsg.findIndex((elem) => elem.rowid === rec);
            let xhrObj2 = new XMLHttpRequest;
            let url = RemoteURL + "index_jsn.cfm";
            let params = encodeURI("txtAcao=4&message_id=" + scop.pushmsg[idx].message_id + "&excluir=true");
            xhrObj2.onload = (resposta) => { }
                ;
            xhrObj2.onerror = (err) => {
                console.log("não removido(s).", err)
            }
                ;
            xhrObj2.open("POST", url, true);
            xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
            xhrObj2.send(params);
            if (scop.pushmsg[idx].read == 0)
                scop.badge -= 1;
            scop.pushmsg.splice(idx, 1);
            scop.componente_modalCorrespondencia.dataPush.splice(idx, 1);
            scop.componente_modalCorrespondencia.dataMsg.splice(idx, 1);
            scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
            let lido = scop.pushmsg.filter((msg) => msg.read === 1);
            let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
            for (e of lido)
                n_lido.push(e);
            scop.pushmsg = n_lido;
            scop.componente_modalCorrespondencia.scrollOnePush();
            scop.$apply()
        }).fail(function (e) {
            console.log("IndexedDB deletePushRecord: ", e)
        });
    else
        console.log("Scop ainda não foi criada.")
}
function deletePushRecords() {
    if (scop && pushidb) {
        var pushdf = pushidb.valuesByIndex("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
        pushdf.done(function (items) {
            let meio = "";
            let lidos = "";
            for (var i = 0; i < items.length; i++) {
                if (lidos != "")
                    lidos += ",";
                lidos += items[i].message_id
            }
            if (lidos != "") {
                let xhrObj2 = new XMLHttpRequest;
                let url = RemoteURL + "index_jsn.cfm";
                let params = encodeURI("txtAcao=4&message_id=" + lidos + "&excluir=true");
                xhrObj2.onload = (resposta) => { }
                    ;
                xhrObj2.onerror = (err) => {
                    console.log("não atualizado o(s) lido(s)", err)
                }
                    ;
                xhrObj2.open("POST", url, true);
                xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
                xhrObj2.send(params)
            }
            pushidb.remove("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
            scop.badge = 0;
            scop.pushmsg = [];
            scop.componente_modalCorrespondencia.dataPush = [];
            scop.$apply()
        })
    } else
        console.log("Scop ainda não foi criada.")
}
function readedPushRecord(rec) {
    if (scop && pushidb) {
        let idx = scop.pushmsg.findIndex((elem) => elem.rowid === rec);
        scop.pushmsg[idx].read = 1;
        pushidb.get("MSGS", scop.pushmsg[idx].rowid).done(function (dbdata) {
            dbdata.read = 1;
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB readedPushRecordsPut: ", e)
            });
            if (scop.badge > 0)
                scop.badge -= 1;
            scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
            let lido = scop.pushmsg.filter((msg) => msg.read === 1);
            let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
            for (e of lido)
                n_lido.push(e);
            scop.pushmsg = n_lido;
            scop.$apply()
        }).fail(function (e) {
            console.log("IndexedDB readedPushRecordsGet: ", e)
        })
    } else
        console.log("Scop ainda não foi criada.")
}
function readedPushRecords() {
    if (scop && pushidb) {
        var pushdf = pushidb.valuesByIndex("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
        pushdf.done(function (items) {
            let meio = "";
            let lidos = "";
            for (var i = 0; i < items.length; i++)
                if (items[i].read == 0) {
                    if (lidos != "")
                        lidos += ",";
                    lidos += items[i].message_id;
                    let idx = scop.pushmsg.findIndex((elem) => elem.rowid === items[i].rowid);
                    scop.pushmsg[idx].read = 1;
                    pushidb.get("MSGS", scop.pushmsg[idx].rowid).done(function (dbdata) {
                        dbdata.read = 1;
                        pushidb.put("MSGS", dbdata).fail(function (e) {
                            console.log("IndexedDB readedPushRecordsPut: ", e)
                        })
                    }).fail(function (e) {
                        console.log("IndexedDB readedPushRecordsGet: ", e)
                    })
                }
            if (lidos != "") {
                let xhrObj2 = new XMLHttpRequest;
                let url = RemoteURL + "index_jsn.cfm";
                let params = encodeURI("txtAcao=4&message_id=" + lidos);
                xhrObj2.onload = (resposta) => { }
                    ;
                xhrObj2.onerror = (err) => {
                    console.log("não atualizado o(s) lido(s)", err)
                }
                    ;
                xhrObj2.open("POST", url, true);
                xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
                xhrObj2.send(params)
            }
            scop.badge = 0;
            scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
            let lido = scop.pushmsg.filter((msg) => msg.read === 1);
            let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
            for (e of lido)
                n_lido.push(e);
            scop.pushmsg = n_lido;
            scop.$apply();
            if (AppMobile && typeof plugins["cordova-plugin-badge"] !== "undefined")
                cordova.plugins.notification.badge.set(scop.badge)
        });
        pushdf.fail(function (e) {
            console.log("IndexdDB-PushAngular: ", e)
        })
    } else
        console.log("Scop ainda não foi criada.")
}
function pushAngular() {
    if (scop && pushidb) {
        var pushdf = pushidb.valuesByIndex("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
        pushdf.done(function (items) {
            scop.pushmsg = [];
            scop.badge = 0;
            for (var i = 0; i < items.length; i++) {
                if (items[i].read == 0)
                    scop.badge += 1;
                scop.pushmsg[i] = items[i]
            }
            if (AppMobile && typeof plugins["cordova-plugin-badge"] !== "undefined")
                cordova.plugins.notification.badge.set(scop.badge);
            scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
            let lido = scop.pushmsg.filter((msg) => msg.read === 1);
            let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
            for (e of lido)
                n_lido.push(e);
            scop.pushmsg = n_lido;
            if (scop.componente_modalCorrespondencia) {
                scop.componente_modalCorrespondencia.dataPush = [];
                scop.componente_modalCorrespondencia.cm_card = [];
                for (var i = 0; i < scop.pushmsg.length; i++) {
                    if (scop.pushmsg[i].read == 0)
                        scop.componente_modalCorrespondencia.cm_card[i] = true;
                    scop.componente_modalCorrespondencia.dataPush.push(scop.pushmsg[i]);
                    scop.componente_modalCorrespondencia.dataMsg[i] = moment(scop.pushmsg[i].date).format("DD/MM/YYYY HH:mm");
                    scop.pushmsg[i].miniDate = moment(scop.pushmsg[i].date).format("DD/MM/YYYY HH:mm")
                }
            }
            scop.$apply();
            if (!scop.componente_modalCorrespondencia)
                transSuccessModal()
        });
        pushdf.fail(function (e) {
            console.log("IndexdDB-PushAngular: ", e)
        })
    } else
        console.log("Scop ainda não foi criada.")
}
var schema = {
    autoScheme: true,
    stores: [{
        name: "MSGS",
        autoIncrement: true,
        keyPath: "rowid",
        indexes: [{
            name: "message_id",
            keyPath: "message_id",
            unique: true,
            multiEntry: false
        }, {
            name: "sync_id",
            keyPath: "sync_id",
            unique: false,
            multiEntry: false
        }, {
            name: "email",
            keyPath: "email",
            unique: false,
            multiEntry: false
        }]
    }]
};
var dboptions = {
    mechanisms: ["indexeddb", "websql"]
};
var pushidb = new ydn.db.Storage("pushdb", schema, dboptions);
blockpushsync = false;
janelapushsync = false;
if (!AppMobile)
    try {
        setTimeout(function () {
            pushAngular();
            setTimeout(function () {
                if (!blockpushsync)
                    syncPushTable()
            }, 3E3)
        }, 3E3)
    } catch (error) {
        console.log("O seu browser não tem essa funcionalidade. Algumas coisas podem não funcionar corretamente...", error)
    }
function syncPushTable() {
    var pushdf = pushidb.valuesByIndex("MSGS", "email", ydn.db.KeyRange.only(scop.email_unidade));
    var chainPromises = [];
    var promessas = 0;
    pushdf.done(function (items) {
        let syncid = 0;
        let minSyncid = 0;
        for (var i = 0; i < items.length; i++) {
            if (items[i].sync_id > syncid)
                syncid = items[i].sync_id;
            if (items[i].sync_id < minSyncid || minSyncid == 0)
                minSyncid = items[i].sync_id
        }
        let xhrObj = new XMLHttpRequest;
        let url = RemoteURL + "index_jsn.cfm";
        let params = encodeURI("txtAcao=3&syncid=" + syncid + "&minsyncid=" + minSyncid);
        xhrObj.onload = (resposta) => {
            let inserido = false;
            MSGS = JSON.parse(resposta.currentTarget.response).MSGS;
            for (var i = 0; i < MSGS.length; i++) {
                hit = 0;
                for (var r = 0; r < items.length; r++)
                    if (items[r].message_id == MSGS[i].SYNC_ID) {
                        hit += 1;
                        if (items[r].sync_id == "undefined") {
                            chainPromises[promessas] = Promise((resolve, reject) => {
                                pushidb.get("MSGS", items[r].rowid).done(function (dbdata) {
                                    dbdata.sync_id = MSGS[i].SYNC_ID;
                                    pushidb.put("MSGS", dbdata).done(function (dbdata) {
                                        resolve(true)
                                    }).fail(function (e) {
                                        resolve(true)
                                    })
                                }).fail(function (e) {
                                    resolve(true);
                                    console.log("IndexedDB syncPushTableGet: ", e)
                                });
                                items[r].sync_id = MSGS[i].SYNC_ID
                            }
                            );
                            promessas += 1
                        }
                        if (MSGS[i].LME_PARTITION > 3) {
                            chainPromises[promessas] = new Promise((resolve, reject) => {
                                let idx = scop.pushmsg.findIndex((elem) => elem.rowid === items[r].rowid);
                                if (idx != -1 && scop.pushmsg && scop.pushmsg[idx] && scop.pushmsg[idx].read == 0)
                                    scop.badge -= 1;
                                scop.pushmsg.splice(idx, 1);
                                scop.componente_modalCorrespondencia.dataPush.splice(idx, 1);
                                scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
                                let lido = scop.pushmsg.filter((msg) => msg.read === 1);
                                let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
                                for (e of lido)
                                    n_lido.push(e);
                                scop.pushmsg = n_lido;
                                pushidb.remove("MSGS", items[r].rowid).done(function (s) {
                                    resolve(true)
                                }).fail(function (e) {
                                    console.log("IndexedDB deletesyncPushTable: ", e);
                                    resolve(true)
                                })
                            }
                            );
                            promessas += 1
                        } else if (items[r].read > MSGS[i].LME_PARTITION - 2) {
                            chainPromises[promessas] = new Promise((resolve, reject) => {
                                let xhrObj2 = new XMLHttpRequest;
                                let url = RemoteURL + "index_jsn.cfm";
                                let params = encodeURI("txtAcao=4&message_id=" + MSGS[i].SYNC_ID);
                                xhrObj2.onload = (resposta) => {
                                    resolve(true)
                                }
                                    ;
                                xhrObj2.onerror = (err) => {
                                    console.log("não atualizado o lido", err);
                                    reject(true)
                                }
                                    ;
                                xhrObj2.open("POST", url, true);
                                xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
                                xhrObj2.send(params)
                            }
                            );
                            promessas += 1
                        } else if (items[r].read < MSGS[i].LME_PARTITION - 2) {
                            chainPromises[promessas] = new Promise((resolve, reject) => {
                                readedPushRecord(items[r].rowid);
                                let idx = scop.pushmsg.findIndex((elem) => elem.rowid === items[r].rowid);
                                scop.pushmsg[idx].read = 1;
                                pushidb.get("MSGS", scop.pushmsg[idx].rowid).done(function (dbdata) {
                                    dbdata.read = 1;
                                    pushidb.put("MSGS", dbdata).fail(function (e) {
                                        console.log("IndexedDB readedPushRecordsPut: ", e)
                                    });
                                    if (scop.badge > 0)
                                        scop.badge -= 1;
                                    scop.pushmsg = scop.pushmsg.sort((txt1, txt2) => txt1.date < txt2.date ? 1 : txt1.date > txt2.date ? -1 : 0);
                                    let lido = scop.pushmsg.filter((msg) => msg.read === 1);
                                    let n_lido = scop.pushmsg.filter((msg) => msg.read === 0);
                                    for (e of lido)
                                        n_lido.push(e);
                                    scop.pushmsg = n_lido;
                                    resolve(true)
                                }).fail(function (e) {
                                    resolve(true);
                                    console.log("IndexedDB readedPushRecordsGet: ", e)
                                })
                            }
                            );
                            promessas += 1
                        }
                    }
                if (hit == 0 && MSGS[i].LME_PARTITION < 4) {
                    chainPromises[promessas] = new Promise((resolve, reject) => {
                        if (MSGS[i].LME_PARTITION < 3) {
                            scop.componente_modalCorrespondencia.bodyMsg = MSGS[i].LME_BODY;
                            scop.componente_modalCorrespondencia.titleMsg = MSGS[i].LME_TITLE;
                            inserido = true
                        }
                        dataInicio = MSGS[i].LME_DT_ENVIO;
                        if (dataInicio.length > 0) {
                            dia = dataInicio.split("/")[0];
                            mes = dataInicio.split("/")[1];
                            ano = dataInicio.split("/")[2].split(" ")[0];
                            hora = dataInicio.split("/")[2].split(" ")[1].split(":")[0];
                            minuto = dataInicio.split("/")[2].split(" ")[1].split(":")[1];
                            dataEscolhida = new Date(ano, Number(mes) - 1, dia, hora, minuto)
                        } else
                            dataEscolhida = new Date;
                        var dbdata = {
                            "date": dataEscolhida.getTime(),
                            "title": MSGS[i].LME_TITLE,
                            "message": MSGS[i].LME_BODY,
                            "read": MSGS[i].LME_PARTITION - 2,
                            "message_id": MSGS[i].SYNC_ID,
                            "email": scop.email_unidade,
                            "sync_id": MSGS[i].SYNC_ID - 5,
                            "area": MSGS[i].LME_AREA,
                            "area_local": MSGS[i].LME_AREA_LOCAL,
                            "area_id": MSGS[i].LME_AREA_ID
                        };
                        pushidb.put("MSGS", dbdata).fail(function (e) {
                            resolve(true);
                            console.log("IndexedDB syncPushTableInserirLocal: ", e)
                        }).done(function () {
                            console.log("Inserido em sincronia");
                            resolve(true)
                        })
                    }
                    );
                    promessas += 1
                }
            }
            Promise.all(chainPromises).then((resultado) => {
                if (todosTrue(resultado)) {
                    pushAngular();
                    if (inserido)
                        scop.timeout(function () {
                            if (janelapushsync) {
                                scop.componente_modalCorrespondencia.correspondenciaModal(true);
                                janelapushsync = false
                            } else {
                                if (uiSounds)
                                    uiSounds.playSound("sounds/notify/Bud.mp3");
                                if (!scop.componente_modalCorrespondencia.abaDeMSGAberta)
                                    scop.componente_modalCorrespondencia.alertaMsg = true;
                                scop.$apply()
                            }
                        });
                    else if (janelapushsync) {
                        scop.componente_modalCorrespondencia.correspondenciaModal(true);
                        janelapushsync = false
                    }
                    blockpushsync = false
                }
            }
            )
        }
            ;
        xhrObj.onerror = (err) => {
            console.log(err)
        }
            ;
        xhrObj.open("POST", url, true);
        xhrObj.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhrObj.send(params)
    })
}
function todosTrue(resultado) {
    let contador = 0;
    for (res of resultado)
        if (res)
            contador += 1;
    return resultado.length === contador
}
function dropPushTable() {
    if (scop && pushidb) {
        var pushdf = pushidb.values("MSGS");
        pushdf.done(function (items) {
            pushidb.clear("MSGS")
        });
        pushdf.fail(function (e) {
            console.log("IndexdDB-dropPushTable: ", e)
        })
    } else
        console.log("Scop ainda não foi criada.")
}
function transError(t, e) {
    console.log("Error occured ! Code:" + e.code + " Message : " + e.message)
}
function transSuccess(t, r) { }
function transSuccessModal(t, r) {
    $(document).ready(function () {
        scop.renderModalPushMSG()
    })
}
var uiSounds = false;
function trocaNotch(valorNotch) {
    if (device.platform == "iOS") {
        const notchValue = document.documentElement.style.getPropertyValue("--sat");
        if (window.screen.orientation.type == "landscape-primary" || window.screen.orientation.type == "landscape-secondary") {
            document.documentElement.style.setProperty("--notch-inset-top", notchValue);
            document.querySelector("body").style.setProperty("padding-top", "var(--sat)");
            document.querySelector(".sidebar").style.setProperty("margin-top", "var(--sat)");
            document.querySelector(".topbar").style.setProperty("top", "var(--sat)");
            document.querySelector(".camerapadding").style.setProperty("padding-top", "var(--sat)")
        } else if (window.screen.orientation.type == "portrait-primary") {
            document.documentElement.style.setProperty("--notch-inset-top", notchValue);
            document.querySelector("body").style.setProperty("padding-top", "calc(var(--sat) - 10px)");
            document.querySelector(".sidebar").style.setProperty("margin-top", "calc(var(--sat) - 10px)");
            document.querySelector(".topbar").style.setProperty("top", "calc(var(--sat) - 10px)");
            document.querySelector(".camerapadding").style.setProperty("padding-top", "calc(var(--sat) - 10px)")
        }
    } else if (device.platform == "Android") {
        document.documentElement.style.setProperty("--notch-inset-top", valorNotch + "px");
        document.querySelector("body").style.setProperty("padding-top", "var(--notch-inset-top)");
        document.querySelector(".sidebar").style.setProperty("margin-top", "var(--notch-inset-top)");
        document.querySelector(".topbar").style.setProperty("top", "var(--notch-inset-top)");
        document.querySelector(".camerapadding").style.setProperty("padding-top", "var(--notch-inset-top)")
    }
}
var pluginsVersoes = {};
var MAX_DIALOG_WAIT_TIME_ANDROID = 60 * 1E3;
var ratingTimerId;
function ratingDialogNotShown() {
    console.warn(`Rating dialog outcome not received (after ${MAX_DIALOG_WAIT_TIME_ANDROID} ms)`)
}
var dataRegRating = 0;
function rating(tempo = 5E3) {
    setTimeout(() => {
        if (AppMobile == true && !!cordova) {
            const hasReview = cordova.require("cordova/plugin_list").findIndex((x) => x.id == "cordova-launch-review.LaunchReview");
            if (hasReview != -1 && (cordova.platformId == "android" || cordova.platformId == "ios") && dataRegRating == 0) {
                if (cordova.platformId == "android")
                    ratingTimerId = setTimeout(ratingDialogNotShown, MAX_DIALOG_WAIT_TIME_ANDROID);
                LaunchReview.rating(function (status) {
                    if (scop)
                        scop.formRegRating();
                    if (status == "requested") {
                        console.log("Displayed rating dialog");
                        clearTimeout(ratingTimerId)
                    } else if (status == "shown")
                        clearTimeout(ratingTimerId);
                    else if (status === "dismissed")
                        clearTimeout(ratingTimerId)
                }, function (err) {
                    console.error("Error launching rating dialog.");
                    clearTimeout(ratingTimerId)
                })
            } else if (cordova.platformId == "ios" && dataRegRating == 0)
                if (scop) {
                    scop.formRegRating();
                    if (confirm("Gostaria de avaliar nosso aplicativo?\n\nPara avaliar o nosso aplicativo basta aceitar esta mensagem e na tela que será aberta a seguir procurar pelo link AVALIAR.\n\n Também é possível clicar nas estrelinhas..."))
                        scop.openDoc("", "", "", "https://apps.apple.com/br/app/brcondominio/id1441227069", 0, false)
                }
        }
    }
        , tempo)
}
function onDeviceReady() {
    scop.appMobileLoaded = true;
    if (typeof StatusBar == "object")
        trySomeTimes(async function () {
            return await new Promise((resolve, reject) => {
                try {
                    if (device.platform == "Android") {
                        StatusBar.overlaysWebView(true);
                        StatusBar.styleDefault();
                        StatusBar.backgroundColorByHexString("#fff");
                        if (indexver < 4)
                            StatusBar.hide()
                    } else if (device.platform == "iOS") {
                        const styleIOS = window.getComputedStyle(document.getElementsByTagName("head")[0]);
                        const notchVal = styleIOS.getPropertyValue("--sat");
                        document.getElementsByClassName("topbar-right")[0].style.setProperty("align-self", "unset");
                        document.querySelector(".correspondencia_modal .cm_header").style.setProperty("height", "calc(50px + var(--sat))");
                        styleIOS.setProperty("--notch-inset-top", notchVal);
                        if (notchVal == "0px" || !notchVal)
                            StatusBar.hide();
                        StatusBar.overlaysWebView(false);
                        StatusBar.styleDefault();
                        StatusBar.backgroundColorByHexString("#fff")
                    }
                    resolve("Ajuste da barra finalizado...")
                } catch (error) {
                    resolve(null)
                }
            }
            )
        }, function (resultado) {
            console.info("Ajuste da barra terminado...")
        }, function (error) {
            console.error(error)
        });
    if (window.AndroidNotch)
        trySomeTimes(async function () {
            return await new Promise((resolve, reject) => {
                try {
                    if (device.platform == "Android")
                        window.AndroidNotch.getInsetTop((px) => {
                            trocaNotch(px);
                            window.screen.orientation.addEventListener("change", function () {
                                trocaNotch(px)
                            });
                            if (px == "0" || !px)
                                StatusBar.hide();
                            resolve("Ajuste de tela terminado...")
                        }
                            , (err) => {
                                console.error(`Falha no ajuste de tela`);
                                reject(err)
                            }
                        )
                } catch (error) {
                    resolve(null)
                }
            }
            )
        }, function (resultado) {
            console.info("Ajuste de tela finalizado...")
        }, function (error) {
            console.error(error)
        });
    pluginsVersoes = cordova.require("cordova/plugin_list").metadata;
    if (!device.name)
        device.name = "(name)";
    androidTesta = device.platform;
    plugins = cordova.require("cordova/plugin_list").metadata;
    if (device.platform == "Android")
        basedir = cordova.file.externalApplicationStorageDirectory;
    else if (device.platform == "iOS") {
        basedir = cordova.file.documentsDirectory;
        trySomeTimes(async function () {
            return await new Promise((resolve, reject) => {
                try {
                    trocaNotch();
                    window.screen.addEventListener("change", function () {
                        trocaNotch()
                    });
                    resolve("Ajuste de tela terminado...")
                } catch (error) {
                    resolve(null)
                }
            }
            )
        }, function (resultado) {
            console.info("Ajuste de tela finalizado...")
        }, function (error) {
            console.error(error)
        });
        try {
            Keyboard.hideFormAccessoryBar(false)
        } catch (error) {
            console.log("Error na Keyboard em hideFormAccessoryBar")
        }
    } else
        basedir = cordova.file.documentsDirectory;
    locapatmp = cordova.file.tempDirectory;
    if (device.platform == "iOS")
        locapaimg = cordova.file.tempDirectory;
    else
        locapaimg = basedir + "arquivos/";
    try {
        LimpaDir()
    } catch (ev) {
        alert(ev.message)
    }
    refazerDiretorio();
    document.addEventListener("backbutton", onBackKeyDown, false);
    if (typeof plugins["cordova-plugin-ui-sounds"] !== "undefined") {
        uiSounds = cordova.require("cordova-plugin-ui-sounds.Plugin");
        var Soms = [];
        Soms[0] = "sounds/notify/Bud.mp3";
        Soms[1] = "sounds/notify/Flower.mp3";
        Soms[2] = "sounds/notify/Fruit.mp3";
        Soms[3] = "sounds/notify/Qrcode.mp3";
        Soms[4] = "sounds/notify/Error.mp3";
        Soms[5] = "sounds/notify/Camera.mp3";
        uiSounds.preloadMultiple(Soms).then(function () {
            console.log("Sucesso na carga de sons.")
        }).catch((error) => console.log("Erro no carregamento de sons: ", error))
    }
    try {
        if (typeof plugins["cordova-plugin-fcm-with-dependecy-updated"] === "undefined")
            console.log("Não foi detectado plugin de FCM.");
        else {
            if (typeof FCMPlugin !== "undefined" && typeof FCM === "undefined")
                window.FCM = FCMPlugin;
            setupListeners();
            pushAngular()
        }
    } catch (ev) {
        alert(ev.message)
    }
    if (indexver > 4) {
        console.log("Inicializando interceptador de imagens cdvfile://...");
        const observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === 1) {
                        if (node.tagName === "IMG" && node.src && node.src.startsWith("cdvfile://")) {
                            console.log("Interceptando imagem cdvfile://", node.src);
                            convertCdvfileImage(node)
                        }
                        const images = node.querySelectorAll ? node.querySelectorAll('img[src^="cdvfile://"]') : [];
                        images.forEach(function (img) {
                            console.log("Interceptando imagem cdvfile:// em sub-elemento", img.src);
                            convertCdvfileImage(img)
                        });
                        if (node.tagName === "IMG" && node.src && node.src.startsWith("file://")) {
                            console.log("Interceptando imagem file://", node.src);
                            convertCdvfileImage(node)
                        }
                        const images2 = node.querySelectorAll ? node.querySelectorAll('img[src^="file://"]') : [];
                        images2.forEach(function (img) {
                            console.log("Interceptando imagem file:// em sub-elemento", img.src);
                            convertCdvfileImage(img)
                        })
                    }
                })
            })
        }
        );
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        function convertCdvfileImage(imgElement) {
            const originalSrc = imgElement.src;
            console.log("Convertendo imagem:", originalSrc);
            window.resolveLocalFileSystemURL(originalSrc, function (fileEntry) {
                fileEntry.file(function (file) {
                    const reader = new FileReader;
                    reader.onload = function (e) {
                        console.log("Imagem convertida com sucesso para base64");
                        imgElement.src = e.target.result
                    }
                        ;
                    reader.onerror = function (error) {
                        console.error("Erro ao converter imagem:", error)
                    }
                        ;
                    reader.readAsDataURL(file)
                }, function (error) {
                    console.error("Erro ao acessar arquivo:", error)
                })
            }, function (error) {
                console.error("Erro ao resolver URL do arquivo:", error)
            })
        }
        const existingImages = document.querySelectorAll('img[src^="cdvfile://"]');
        existingImages.forEach(function (img) {
            console.log("Convertendo imagem existente:", img.src);
            convertCdvfileImage(img)
        });
        console.log("Interceptador de imagens cdvfile:// inicializado com sucesso");
        const existingImages2 = document.querySelectorAll('img[src^="file://"]');
        existingImages.forEach(function (img) {
            console.log("Convertendo imagem existente:", img.src);
            convertCdvfileImage(img)
        });
        console.log("Interceptador de imagens file:// inicializado com sucesso")
    }
}
function formatNow() {
    var now = new Date;
    return now.getHours() + ":" + now.getMinutes() + ":" + now.getSeconds() + "." + now.getMilliseconds()
}
function addToLog(log) {
    console.log(log)
}
function trySomeTimes(asyncFunc, onSuccess, onFailure, customTries) {
    var tries = typeof customTries === "undefined" ? 50 : customTries;
    var interval = setTimeout(function () {
        if (typeof asyncFunc !== "function") {
            onSuccess("Unavailable");
            return
        }
        asyncFunc().then(function (result) {
            if (result !== null && result !== "" || tries < 0)
                onSuccess(result);
            else
                trySomeTimes(asyncFunc, onSuccess, onFailure, tries - 1)
        }).catch(function (e) {
            console.log(e, "error");
            clearInterval(interval);
            onFailure(e)
        })
    }, 100)
}
function setupOnTokenRefresh() {
    FCM.eventTarget.addEventListener("tokenRefresh", function (data) {
        addToLog("<p>FCM Token refreshed to " + data.detail + "</p>")
    }, false)
}
function addToDB(data) {
    let req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only(data.detail.message_id));
    req.done(function (count) {
        if (count == 0) {
            blockpushsync = true;
            var dbdata = {
                "date": Date.now(),
                "title": data.detail.title,
                "message": data.detail.body,
                "read": 0,
                "message_id": data.detail.message_id,
                "email": scop.email_unidade,
                "area": data.detail.area,
                "area_local": data.detail.area_local,
                "area_id": data.detail.area_id,
                "sync_id": ""
            };
            pushidb.put("MSGS", dbdata).fail(function (e) {
                console.log("IndexedDB addToDB: ", e)
            }).done(function () {
                pushAngular();
                if (data.detail.wasTapped)
                    setTimeout(function () {
                        scop.componente_modalCorrespondencia.correspondenciaModal(true)
                    });
                else {
                    if (uiSounds)
                        uiSounds.playSound("sounds/notify/Bud.mp3");
                    scop.componente_modalCorrespondencia.bodyMsg = data.detail.body;
                    scop.componente_modalCorrespondencia.titleMsg = data.detail.title;
                    scop.componente_modalCorrespondencia.alertaMsg = true;
                    scop.$apply()
                }
            })
        } else if (data.detail.wasTapped)
            setTimeout(function () {
                scop.componente_modalCorrespondencia.correspondenciaModal(true)
            });
        console.log(count)
    })
}
function butaoTestePush() {
    let xhrObj2 = new XMLHttpRequest;
    let url = RemoteURL + "index_jsn.cfm";
    let params = encodeURI("txtAcao=6");
    xhrObj2.onload = (resposta) => {
        if (!AppMobile)
            setTimeout(function () {
                syncPushTable()
            })
    }
        ;
    xhrObj2.onerror = (err) => {
        console.log("Erro ao chamar o push...", err)
    }
        ;
    xhrObj2.open("POST", url, true);
    xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhrObj2.send(params)
}
function setupOnNotification() {
    FCM.eventTarget.addEventListener("notification", function (data) {
        let xhrObj2 = new XMLHttpRequest;
        let url = RemoteURL + "index_jsn.cfm";
        let params = encodeURI("txtAcao=5");
        xhrObj2.onload = (resposta) => {
            respjson = JSON.parse(resposta.currentTarget.response);
            if (respjson.CONTROLE && respjson.CONTROLE.REDIRECIONA == 0) {
                if (data.detail.wasTapped) {
                    FCM.clearAllNotifications();
                    janelapushsync = true
                } else
                    janelapushsync = false;
                setTimeout(function () {
                    syncPushTable()
                })
            } else
                window.location = "login.html" + urlQueryString
        }
            ;
        xhrObj2.onerror = (err) => {
            console.log("Erro verifica logado", err)
        }
            ;
        xhrObj2.open("POST", url, true);
        xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhrObj2.send(params)
    }, false);
    FCM.getInitialPushPayload().then((payload) => {
        if (typeof payload == "object")
            if (payload != null) {
                let xhrObj2 = new XMLHttpRequest;
                let url = RemoteURL + "index_jsn.cfm";
                let params = encodeURI("txtAcao=5");
                xhrObj2.onload = (resposta) => {
                    respjson = JSON.parse(resposta.currentTarget.response);
                    if (respjson.CONTROLE && respjson.CONTROLE.REDIRECIONA == 0) {
                        blockpushsync = true;
                        if (!payload.detail)
                            payload.detail = JSON.parse(decodeURIComponent(escape(JSON.stringify(payload))));
                        let req = pushidb.count("MSGS", "message_id", ydn.db.KeyRange.only(payload.detail.message_id));
                        req.done(function (count) {
                            if (count == 0) {
                                if (payload.detail.wasTapped)
                                    janelapushsync = true;
                                setTimeout(function () {
                                    syncPushTable()
                                }, 2E3)
                            }
                            if (payload.detail.wasTapped)
                                FCM.clearAllNotifications()
                        })
                    } else
                        window.location = "login.html" + urlQueryString
                }
                    ;
                xhrObj2.onerror = (err) => {
                    console.log("Erro verifica logado", err)
                }
                    ;
                xhrObj2.open("POST", url, true);
                xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
                xhrObj2.send(params)
            }
    }
    ).catch((error) => {
        addToLog("<p>Initial Payload Error</p><pre>" + JSON.stringify(error, null, 2) + "</pre>")
    }
    )
}
function logFCMToken() {
    trySomeTimes(FCM.getToken, function (token) {
        addToLog("<p>Started listening FCM as " + token + "</p>");
        let xhrObj = new XMLHttpRequest;
        let url = RemoteURL + "index_jsn.cfm";
        let params = encodeURI("txtAcao=1&fdname=" + device.name.replaceAll("'", "´").replaceAll('"', "´") + "&fdid=" + device.uuid + "&fdplat=" + device.platform + "&fdmod=" + device.model.replaceAll("'", "´").replaceAll('"', "´") + "&fdfcm=" + token);
        xhrObj.onload = (resposta) => {
            setTimeout(function () {
                if (!blockpushsync)
                    syncPushTable()
            }, 3E3)
        }
            ;
        xhrObj.onerror = (err) => {
            console.log(err)
        }
            ;
        xhrObj.open("POST", url, true);
        xhrObj.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhrObj.send(params)
    }, function (error) {
        addToLog("<p>Error on listening for FCM token: " + error + "</p>")
    })
}
function clearFCMBadge() {
    trySomeTimes(FCM.getToken, function (token) {
        addToLog("<p>Limpando Badge " + token + "</p>");
        let xhrObj = new XMLHttpRequest;
        let url = RemoteURL + "index_jsn.cfm";
        let params = encodeURI("txtAcao=2&fdname=" + device.name.replaceAll("'", "´").replaceAll('"', "´") + "&fdid=" + device.uuid + "&fdplat=" + device.platform + "&fdmod=" + device.model.replaceAll("'", "´").replaceAll('"', "´") + "&fdfcm=" + token);
        xhrObj.onload = (resposta) => { }
            ;
        xhrObj.onerror = (err) => {
            console.log(err)
        }
            ;
        xhrObj.open("POST", url, true);
        xhrObj.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhrObj.send(params)
    }, function (error) {
        addToLog("<p>Error on listening for FCM token: " + error + "</p>")
    })
}
function getFCMToken() {
    return FCM.getToken().then();
    return trySomeTimes(FCM.getToken, function (token) {
        return token
    }, function (error) {
        return ""
    })
}
function logAPNSToken() {
    if (cordova.platformId !== "ios")
        return;
    FCM.getAPNSToken(function (token) {
        addToLog("<p>Started listening APNS as " + token + "</p>")
    }, function (error) {
        addToLog("<p>Error on listening for APNS token: " + error + "</p>")
    })
}
function setupClearAllNotificationsButton() { }
function setupClearAllNotificationsButton() { }
function waitForPermission(callback) {
    FCM.requestPushPermission().then(function (didIt) {
        if (didIt)
            callback();
        else
            addToLog("<p>As permissões de envio de mensagem ao App ainda não foram concedidas</p>")
    }).catch(function (error) {
        addToLog("<p>Erro verificando as permissões de envio de mensagem ao App: " + error + "</p>")
    })
}
function setupListeners() {
    waitForPermission(function () {
        FCM.createNotificationChannel({
            id: "sound_alert6",
            name: "Sound Alert6",
            importance: "high",
            sound: "elet_mp3",
            vibration: true
        });
        logFCMToken();
        setupOnTokenRefresh();
        setupOnNotification()
    })
}
app.run(function ($state) {
    window.myAppErrorlog = [];
    $state.defaultErrorHandler(function (error) {
        window.myAppErrorlog.push(error);
        if (!window.navigator.onLine)
            scop.errRet(false)
    })
});
var urlparam = "trocar_unidade";
var urlttparam = "/trocar_unidade";
var state_go_to_the_page = "vazio";
app.config(function ($stateProvider, $urlServiceProvider, $urlRouterProvider, $sceProvider, ChartJsProvider, $compileProvider, $provide, momentPickerProvider, $httpProvider) {
    $httpProvider.interceptors.push("errorInterceptor");
    $provide.decorator("taOptions", ["taRegisterTool", "$delegate", function (taRegisterTool, taOptions) {
        taRegisterTool("fontSize", {
            display: `<div class="dropdown">\n                        <button class="btn dropdown-toggle"\n                                id="fontSizeTextAngular" \n                                data-toggle="dropdown"\n                                data-display="static"\n                                aria-haspopup="true"\n                                aria-expanded="false"\n                                type="button"                                 \n                                style="border: none;">\n                            <i class="fa fa-text-height"></i>\n                            \n                        </button>\n                        <div class="dropdown-menu dropdown-menu-tamanho_fonte" \n                             aria-labelledby="fontSizeTextAngular">\n                            <a class="dropdown-item" ng-repeat="o in options" ng-click="action($event, o.value)">                                \n                                <i ng-if="o.active"\n                                class="fa fa-check"></i>\n                                {{o.name}}\n                            </a>\n                        </div>\n                    </div>`,
            action: function (event, size) {
                if (!!event.stopPropagation) {
                    event.stopPropagation();
                    $("body").trigger("click")
                }
                return this.$editor().wrapSelection("fontSize", parseInt(size))
            },
            options: [{
                name: "xx-pequeno",
                css: "xx-small",
                value: 1
            }, {
                name: "x-pequeno",
                css: "x-small",
                value: 2
            }, {
                name: "pequeno",
                css: "small",
                value: 3
            }, {
                name: "médio",
                css: "medium",
                value: 4
            }, {
                name: "grande",
                css: "large",
                value: 5
            }, {
                name: "x-grande",
                css: "x-large",
                value: 6
            }, {
                name: "xx-grande",
                css: "xx-large",
                value: 7
            }]
        });
        taOptions.toolbar[1].push("fontSize");
        return taOptions
    }
    ]);
    $httpProvider.interceptors.push(function ($rootScope, $timeout) {
        var activeRequests = 0;
        return {
            request: function (config) {
                $rootScope.esperaChamada = true;
                activeRequests++;
                return config
            },
            response: async function (response) {
                activeRequests--;
                try {
                    if (!(await activeRequests > 0)) {
                        $rootScope.esperaChamada = false;
                        $timeout(() => {
                            $rootScope.$apply()
                        }
                        )
                    }
                    return response
                } catch (error) {
                    console.log("Error: " + error)
                }
            }
        }
    });
    momentPickerProvider.options({
        yearsFormat: "YYYY",
        monthsFormat: "MMM",
        dayFormat: "D",
        hoursFormat: "HH:[00]",
        minutesFormat: "HH:mm",
        secondsFormat: "ss",
        minutesStep: 5,
        secondsStep: 1
    });
    $provide.constant("$compileProvider", $compileProvider);
    $sceProvider.enabled(false);
    $urlServiceProvider.rules.otherwise("/");
    $stateProvider.state("inicio", {
        url: "/",
        templateUrl: function ($stateParams) {
            items = "";
            $("body").removeClass("sidebar-open");
            $(".backdrop-sidebar").remove();
            angular.element(document.getElementById("AppController")).scope().hide = false;
            setTimeout(function () {
                $('[data-toggle="tooltip"]').tooltip()
            }, 1E3);
            angular.element(document.getElementById("AppController")).scope().componenteAtual = "";
            angular.element(document.getElementById("AppController")).scope().paramHeaders = [];
            includeScript(RemoteURL + "index.tpl.js");
            angular.element(document.getElementById("AppController")).scope().entrada_componente_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().importacao_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().arq_foi_compartilhado = false;
            return RemoteURL + "index.tpl.html"
        }
    });
    $stateProvider.state("cadastro_edt", {
        url: "/cadastro_edt",
        reload: true,
        params: {
            provider: null,
            db1: null,
            db2: null,
            filter: null
        },
        templateUrl: function ($stateParams) {
            items = "";
            $("#ui_view").empty();
            menuID = $stateParams.db1;
            filterComp = $stateParams.filter;
            let escopo = angular.element(document.getElementById("AppController")).scope();
            escopo.setCryptoVar(menuID);
            escopo.componenteAtual = "";
            escopo.paramHeaders = [];
            escopo.entrada_componente_arq_diretorio = false;
            escopo.importacao_arq_diretorio = false;
            escopo.arq_foi_compartilhado = false;
            escopo.formData = {};
            escopo.esperaHTML = false;
            escopo.busy = true;
            escopo.hide = true;
            cachedScript2("cadastro/cadastro_editar.js");
            cachedCSS("cadastro/cadastro_editar.css");
            let xhrObj2 = new XMLHttpRequest;
            let url = RemoteURL + "inicio.cfm?instance=" + dbCrypto;
            let params = encodeURI("");
            xhrObj2.onload = (resposta) => {
                try {
                    let resp = JSON.parse(resposta.currentTarget.response);
                    escopo.dados = resp;
                    if (escopo.dados.CONTROLE.STATUS === 0 && escopo.dados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $window.location = escopo.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    escopo.alocar_dados(resposta)
                } catch (error) {
                    escopo.busy = false;
                    escopo.hide = false;
                    escopo.errRet(true)
                }
            }
                ;
            xhrObj2.onerror = (err) => {
                escopo.busy = false;
                escopo.hide = false;
                angular.element(document.getElementById("AppController")).scope().errRet(true)
            }
                ;
            xhrObj2.open("POST", url, true);
            xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
            xhrObj2.send(params);
            url = $stateParams.provider;
            return RemoteURL + url
        }
    });
    $stateProvider.state(urlparam, {
        url: urlttparam,
        reload: true,
        params: {
            provider: null
        },
        templateUrl: function ($stateParams) {
            angular.element(document.getElementById("AppController")).scope().trocaUnidade();
            angular.element(document.getElementById("AppController")).scope().componenteAtual = "";
            angular.element(document.getElementById("AppController")).scope().entrada_componente_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().importacao_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().arq_foi_compartilhado = false;
            url = $stateParams.provider;
            return RemoteURL + url
        }
    });
    $stateProvider.state("trocar_senha", {
        url: "/trocar_senha",
        reload: true,
        params: {
            provider: null
        },
        templateUrl: function ($stateParams) {
            dbCryptoINS = dbTrocaSenha;
            angular.element(document.getElementById("AppController")).scope().trocaSenha();
            angular.element(document.getElementById("AppController")).scope().componenteAtual = "";
            angular.element(document.getElementById("AppController")).scope().paramHeaders = [];
            angular.element(document.getElementById("AppController")).scope().entrada_componente_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().importacao_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().arq_foi_compartilhado = false;
            url = $stateParams.provider;
            return RemoteURL + url
        }
    });
    $stateProvider.state("state_go_to_the_page", {
        url: "/:dinamicaURL",
        reload: true,
        params: {
            provider: null,
            db1: null,
            db2: null,
            filter: null,
            dinamicaURL: null
        },
        templateUrl: function ($stateParams) {
            items = "";
            $("#ui_view").empty();
            filterComp = $stateParams.filter;
            menuID = $stateParams.db1;
            angular.element(document.getElementById("AppController")).scope().entrada_componente_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().importacao_arq_diretorio = false;
            angular.element(document.getElementById("AppController")).scope().arq_foi_compartilhado = false;
            url = $stateParams.provider;
            return RemoteURL + url
        }
    });
    $stateProvider.state("psq_sobre", {
        url: "/sobre",
        reload: true,
        params: {
            provider: null,
            db1: null,
            db2: null,
            filter: null
        },
        templateUrl: function ($stateParams) {
            items = "";
            $("#ui_view").empty();
            menuID = $stateParams.db1;
            filterComp = $stateParams.filter;
            let escopo = angular.element(document.getElementById("AppController")).scope();
            escopo.setCryptoVar(menuID);
            escopo.componenteAtual = "";
            escopo.paramHeaders = [];
            escopo.entrada_componente_arq_diretorio = false;
            escopo.importacao_arq_diretorio = false;
            escopo.arq_foi_compartilhado = false;
            escopo.formData = {};
            escopo.esperaHTML = false;
            escopo.busy = false;
            escopo.hide = true;
            cachedCSS("objetos/sobre.css");
            scrollTo(0, 0);
            url = $stateParams.provider;
            return RemoteURL + url
        }
    });
    ChartJsProvider.setOptions({
        chartColors: ["#33ca76", "#1E90FF", "#FF7F00", "#FF6347", "#008B8B"],
        responsive: true
    })
});
app.filter("AddHyphen", function () {
    return function (item) {
        return item + "%"
    }
});
app.filter("sce", ["$sce", function ($sce) {
    return $sce.trustAsHtml
}
]);
app.controller("AppController", function ($scope, $transitions, $http, $timeout, $compile, $window, $interval, $filter, $state, $parse, $document, $location, $anchorScroll, $q, $element, calendarConfig, fileReader, Upload, notify, $templateRequest, $sce, $rootScope, $esperaApply, $utilsService, $compileProvider, textAngularManager, taFixChrome, $redirecionaCentralMensagens) {
    $scope.stateVar = $state;
    $scope.redirecionaCentralMensagens = $redirecionaCentralMensagens;
    $scope.textAngularManager = textAngularManager;
    $scope.reqHttpUpload = $http;
    $scope.$upload = Upload;
    $scope.compile = $compile;
    $scope.regex_ambiente = /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/;
    $scope.transition = $transitions;
    $scope.update_to_file = [];
    $scope.$compileProvider = $compileProvider;
    $scope.taFixChrome = taFixChrome;
    sidebar.close = function () {
        controleTranslate = false;
        if ($('input[type="radio"]:checked + section'))
            $('input[type="radio"]:checked + section').css("transform", "translate3d(0,0,10px)");
        $("body").removeClass("sidebar-open");
        $(".backdrop-sidebar").remove()
    }
        ;
    $scope.paramURL = "";
    $scope.varNovaURL = false;
    $scope.$on("$locationChangeSuccess", function () {
        if ($scope.varNovaURL && $scope.paramURL.length > 0 && $state.params.dinamicaURL !== undefined)
            return setNovaURL($state);
        else
            $scope.paramURL = ""
    });
    $scope.editarCadastro = {
        "TAA_ROTA": "cadastro_edt",
        "TAA_PAGINA": "cadastro/cadastro_editar.html",
        "TAA_ID_1": 8
    };
    $scope.appname = "App Name";
    $scope.infinite_scroll_kill;
    $scope.infinite_scroll_kill_detalhe;
    $scope.detalheShow = false;
    $scope.items = "";
    $scope.items = [];
    $scope.info_card = {};
    $scope.detalhes = [];
    $scope.detalhesPost = {};
    $scope.RemoteURL = RemoteURL;
    $scope.SBF = false;
    $scope.hideLoader = false;
    $scope.hideLoaderMain = false;
    $scope.promptReload = false;
    $scope.fimRegistros = true;
    $scope.fimRegistros_detalhe = true;
    $scope.form1Show = false;
    $scope.date = new Date;
    $scope.myIdDetalhe = "";
    $scope.alertShowAll = false;
    $scope.AppMobile = AppMobile;
    $scope.urlQueryString = urlQueryString;
    $scope.count = 1;
    $scope.paramHeaders = {};
    $scope.primeiroRecurso = 0;
    $scope.checkBox = false;
    $scope.required = true;
    $scope.collapseBal = 0;
    $scope.paramHeaders.str_string = "";
    $scope.data_atual = new Date;
    $scope.androidTesta = androidTesta;
    $scope.entradaPeloMenu = true;
    $scope.chose_to_redirect = "";
    $scope.componente_diretorio_arq = "";
    $scope.direcao_panel = [];
    $scope.importacao_arq_diretorio = false;
    $scope.entrada_componente_arq_diretorio = false;
    $scope.arq_foi_compartilhado = false;
    $scope.dados_push = {};
    $scope.ID_CARD = "";
    $scope.INDEX_CARD = "";
    $scope.ONDE_CARD = "";
    $scope.valueContenteditable = "";
    $scope.window = $window;
    $scope.lugares_redirecionar_diretorio_arq2 = [];
    $scope.setFusoDoBanco = {
        "-12": "Etc/GMT+12",
        "-11": "Etc/GMT+11",
        "-10": "Etc/GMT+10",
        "-8": "Etc/GMT+8",
        "-7": "Etc/GMT+7",
        "-6": "Etc/GMT+6",
        "-5": "Etc/GMT+5",
        "-4": "Etc/GMT+4",
        "-3": "Etc/GMT+3",
        "-2": "Etc/GMT+2",
        "-1": "Etc/GMT+1",
        0: "Etc/GMT-0",
        1: "Etc/GMT-1",
        2: "Etc/GMT-2",
        3: "Etc/GMT-3",
        4: "Etc/GMT-4",
        5: "Etc/GMT-5",
        6: "Etc/GMT-6",
        7: "Etc/GMT-7",
        8: "Etc/GMT-8",
        9: "Etc/GMT-9",
        10: "Etc/GMT-10",
        11: "Etc/GMT-11",
        12: "Etc/GMT-12"
    };
    $scope.indexver = indexver;
    $scope.badge = 0;
    moment.locale("pt-BR");
    moment.tz.setDefault("America/Sao_Paulo");
    $scope.optionsPicker = ["blue", "yellow", "white", "grey", "gold", "brown", "silver", "black", "green", "red"];
    $scope.colorPicker = "";
    $scope.colorChanged = function (newColor, oldColor) {
        $scope.colorPicker = newColor
    }
        ;
    $scope.maxtamanho = function (campo) {
        if (campo && campo != null && campo.length > 0 && document.getElementById(campo)) {
            as = document.getElementById(campo).getAttribute("ng-maxlength");
            return as
        } else
            return ""
    }
        ;
    $scope.setVarDiretorioTransf = function (true_false) {
        $scope.componente_diretorio_arq = true_false
    }
        ;
    $scope.setvari = function (variavel, valor) {
        $scope[variavel] = valor
    }
        ;
    $scope.dateRangeStart = "";
    $scope.dateRangeStartToday = function () {
        return $scope.paramHeaders.dateRangeStart = moment(new Date).format("DD/MM/YYYY HH:mm")
    }
        ;
    $scope.startDateOnSetTime = function (dt) {
        $scope.$broadcast("start-date-changed");
        $scope.slider.value = 1;
        var endDate = moment(dt, "DD/MM/YYYY HH:mm").add(1, "hour").format("DD/MM/YYYY HH:mm");
        $("#txtDataInicio").val(dt);
        $scope.formData.dateRangeEnd = endDate;
        $scope.formData.dateRangeEndTela = endDate;
        $("#txtDataFim").val(endDate);
        $("#dateRangeEnd").trigger("input");
        $("#txtDataInicio").trigger("input");
        $("#txtDataFim").trigger("input");
        $scope.$broadcast("end-date-changed");
        return $scope.paramHeaders.txtDataFim = endDate
    }
        ;
    $scope.endDateOnSetTime = function (dt) {
        $("#txtDataFim").val(dt);
        $("#txtDataFim").trigger("input");
        $scope.formData.dateRangeEndTela = dt;
        $scope.formData.dateRangeEnd = dt;
        $scope.$broadcast("end-date-changed")
    }
        ;
    $scope.startDateBeforeRender = function ($view, $dates) {
        if ($scope.dados.Data_Config) {
            var today = new Date;
            console.log("data", today, $scope.dados.Data_Config);
            today.setHours(moment().hours());
            const hora = moment(today).hours();
            const min = moment(today).minutes();
            const dias = $scope.dados.Data_Config[0].DIAS_INICIO;
            var limitDay = moment(moment(today).valueOf()).add(dias, "d");
            if ($view == "day") {
                today = moment(today).subtract(1, $view);
                limitDay = moment(limitDay).subtract(1, $view)
            } else if ($view == "minute") {
                today = moment(today).subtract(1, $view);
                limitDay = moment(limitDay).subtract(1, $view)
            } else if ($view == "hour") {
                today = moment(today).subtract(1, $view);
                limitDay = moment(limitDay).subtract(1, $view)
            } else {
                today = moment(today);
                limitDay = moment(limitDay)
            }
            $dates.filter(function (date) {
                return date.localDateValue() < today.valueOf() || date.utcDateValue > limitDay.valueOf()
            }).forEach(function (date) {
                date.selectable = false
            })
        }
    }
        ;
    $scope.startDateBeforeRenderBack = function ($dates) {
        const todaySinceMidnight = new Date;
        const hora = todaySinceMidnight.getHours();
        const minutos = todaySinceMidnight.getMinutes();
        const segundos = todaySinceMidnight.getSeconds();
        const milisegundos = todaySinceMidnight.getMilliseconds();
        todaySinceMidnight.setUTCHours(hora, minutos, segundos, milisegundos);
        $dates.forEach(function (date) {
            date.selectable = false
        });
        $dates.filter(function (date) {
            var a_day = moment(date.utcDateValue).local("pt-br")._d;
            var b_day = moment(todaySinceMidnight.getTime()).local("pt-br")._d;
            var ms = moment(a_day, "pt-br").diff(moment(b_day, "pt-br"));
            var d = moment.duration(ms);
            return d.months() === 0 && d.years() === 0 && date.utcDateValue < todaySinceMidnight.getTime()
        }).forEach(function (date) {
            date.selectable = true
        })
    }
        ;
    $scope.endDateBeforeRender = function ($view, $dates, $leftDate, $upDate, $rightDate) {
        if ($("#txtDataInicio").val()) {
            var today = new Date;
            today = moment(today).date();
            var dia = $("#txtDataInicio").val();
            var diaInicio = moment(dia, "DD-MM-YYYY HH:mm");
            const hora = moment(diaInicio).hours();
            const min = moment(diaInicio).minutes();
            const diaS = moment(diaInicio).date();
            const diasIntervalo = $scope.dados.Data_Config[0].DIAS_VISITA;
            var limitDay = moment(moment(diaInicio).valueOf()).add(diasIntervalo, "d");
            var diasL = moment(limitDay).days();
            if ($view == "day")
                diaInicio = moment(diaInicio).subtract(1, "day");
            else if ($view == "minute") {
                diaInicio = moment(diaInicio).add(2, "hour");
                diaInicio = moment(diaInicio).add(5, "minute")
            } else if ($view == "hour") {
                diaInicio = moment(diaInicio).add(1, "hour");
                diaInicio = moment(diaInicio).add(5, "minute")
            }
            $dates.filter(function (date) {
                return date.utcDateValue < diaInicio.valueOf() || limitDay < date.utcDateValue
            }).forEach(function (date) {
                date.selectable = false
            })
        }
    }
        ;
    $scope.startDate = function () {
        $scope.$watch("formData.AGR_ID[0]", function () {
            $scope.$broadcast("start-date-changed")
        })
    }
        ;
    $scope.monthDateToNumber = function (month) {
        month = ("" + month).toLowerCase();
        let monthNumber = 0;
        switch (month) {
            case "jan":
                monthNumber = 0;
                break;
            case "fev":
                monthNumber = 1;
                break;
            case "mar":
                monthNumber = 2;
                break;
            case "abr":
                monthNumber = 3;
                break;
            case "mai":
                monthNumber = 4;
                break;
            case "jun":
                monthNumber = 5;
                break;
            case "jul":
                monthNumber = 6;
                break;
            case "ago":
                monthNumber = 7;
                break;
            case "set":
                monthNumber = 8;
                break;
            case "out":
                monthNumber = 9;
                break;
            case "nov":
                monthNumber = 10;
                break;
            case "dez":
                monthNumber = 11;
                break;
            default:
                break
        }
        return monthNumber
    }
        ;
    $scope.beforeRender = function ($view, $dates, $upDate) {
        if ($scope.dados.CARREGADATAS) {
            var recursoCalendario = [];
            var activeDate = [];
            for (var i in $scope.dados.CARREGADATAS)
                recursoCalendario[i] = $scope.dados.CARREGADATAS[i].DIAS;
            for (var i in recursoCalendario)
                activeDate[i] = moment(new Date(20 + recursoCalendario[i].split("/")[2], recursoCalendario[i].split("/")[1] - 1, recursoCalendario[i].split("/")[0]));
            for (var j in $dates)
                $dates[j].selectable = false;
            for (let i in activeDate)
                for (let j in $dates)
                    if (activeDate[i].format("DD/MM/YYYY") === moment($dates[j].localDateValue()).format("DD/MM/YYYY"))
                        $dates[j].selectable = true
        }
    }
        ;
    $scope.corBeforeRender = function ($dates) {
        const hoje = new Date;
        hoje.setUTCHours(0, 0, 0, 0);
        $dates.filter(function (date) {
            return date.utcDateValue > hoje.getTime()
        }).forEach(function (date) {
            date.selectable = false
        })
    }
        ;
    $scope.startDateRecursos = function (dt) {
        $scope.$broadcast("start-date-changed");
        $scope.slider.value = 1;
        var endDate = moment(dt, "DD/MM/YYYY HH:mm").add(1, "hour").format("DD/MM/YYYY HH:mm");
        $("#txtDataInicio").val(dt);
        $scope.dateRangeEnd = endDate;
        $scope.dateRangeEndTela = endDate;
        $("#txtDataFim").val(endDate);
        $("#dateRangeEnd").trigger("input");
        $("#txtDataInicio").trigger("input");
        $("#txtDataFim").trigger("input");
        $scope.$broadcast("end-date-changed")
    }
        ;
    $scope.SlideChange = function (sliderId) {
        var endDate_ = moment($("#txtDataInicio").val(), "DD/MM/YYYY HH:mm").add($scope.slider.value, "hour").format("DD/MM/YYYY HH:mm");
        if ($scope.slider.value > 5) {
            $("#dropdown2").click();
            $scope.formData.dateRangeEnd = "";
            $("#txtDataFim").val("")
        } else {
            $scope.formData.dateRangeEnd = endDate_;
            $("#txtDataFim").val(endDate_)
        }
        $scope.formData.dateRangeEndTela = $scope.formData.dateRangeEnd;
        $("#txtDataFim").trigger("input");
        $scope.$broadcast("end-date-changed")
    }
        ;
    $scope.slider = {
        value: 1,
        minValue: 1,
        maxValue: 6,
        options: {
            step: 1,
            floor: 1,
            ceil: 6,
            step: 1,
            showSelectionBar: true,
            id: "slider-id",
            onEnd: $scope.SlideChange,
            showTicksValue: true,
            translate: function (value) {
                if (value == 6)
                    return '<i title="Definir e Hora do Término da permissão da visita" data-toggle="tooltip" class="fas fa-calendar-alt"></i>';
                else
                    return value
            }
        }
    };
    $scope.disabled = function (calendarDate, mode) {
        return mode === "day" && (calendarDate.getDay() === 0 || calendarDate.getDay() === 6)
    }
        ;
    $scope.format = "dd-MMM-yyyy";
    $scope.diffSeconds = function (data1) {
        return ((new Date(data1)).getTime() + 3 * 60 * 60 * 1E3) / 1E3 - (new Date).getTime() / 1E3
    }
        ;
    $scope.setCookie = function (nome, valor, segundos) {
        let expira = "";
        if (segundos) {
            let data = new Date;
            data.setTime(data.getTime() + segundos * 1E3);
            expira = "; expires=" + data.toUTCString()
        }
        document.cookie = nome + "=" + (valor || "") + expira + "; path=/; domain=.brcondominio.com.br"
    }
        ;
    $scope.limparBiscoitos = function () {
        removeCookie("tmpToken");
        removeCookie("tmpUUID");
        removeCookie("tmpRefreshToken");
        removeCookie("tmpExp");
        removeCookie("tmpDataDiff");
        removeCookie("tmpRefreshExp");
        removeCookie("tmpValidaAte");
        removeCookie("tmpRoute");
        removeCookie("prelogin");
        removeCookie("tmpRoute");
        removeCookie("tmpValidaAte");
        removeCookie("redirecionamentobrc2");
        localStorage.removeItem("tmpToken");
        localStorage.removeItem("tmpUUID");
        localStorage.removeItem("tmpRefreshToken");
        localStorage.removeItem("tmpExp");
        localStorage.removeItem("tmpDataDiff");
        localStorage.removeItem("tmpRefreshExp");
        localStorage.removeItem("tmpValidaAte");
        localStorage.removeItem("tmpRoute");
        localStorage.removeItem("prelogin");
        localStorage.removeItem("tmpRoute");
        localStorage.removeItem("tmpValidaAte");
        localStorage.removeItem("redirecionamentobrc2");
        localStorage.removeItem("componentes");
        localStorage.removeItem("tmpAvatar");
        localStorage.removeItem("tmpCondominios");
        localStorage.removeItem("tmpCondominio");
        localStorage.removeItem("tmpMenuFavo");
        localStorage.removeItem("tmpMenu");
        localStorage.removeItem("dataAtual");
        localStorage.removeItem("tmpUsuario");
        localStorage.removeItem("cliente_escolhido");
        localStorage.removeItem("local_trabalho");
        localStorage.removeItem("cli_uuid");
        localStorage.removeItem("programador")
    }
        ;
    $scope.ajusteKeyVindoCold = function (lista) {
        let novaLista = [];
        for (let _el of lista) {
            let _ent = Object.entries(_el);
            let _obj = {};
            for (let _k of _ent)
                Object.assign(_obj, {
                    [_k[0].toLowerCase()]: _k[1]
                });
            novaLista.push(_obj)
        }
        return novaLista
    }
        ;
    $scope.formEncaminharBrc2 = function () {
        window.location.href = "https://www.brcondominio.com.br/br2/app/v1/index.html";
        return
    }
        ;
    $scope.chamadaErroQuatrocentos = function () {
        $http({
            url: RemoteURL + "elfo.html",
            method: "POST",
            data: {},
            crossDomain: true,
            xhrFields: {
                widthCredentials: true
            }
        }).then(function (response) {
            $scope.busy = false;
            $scope.hide = true
        }, function (responseError) {
            $scope.errRetInt(responseError);
            throw new Error(`Error ao tentar enviar o error...`);
        }).catch(function (error) {
            throw new Error(`Error ao enviar o error...`);
        })
    }
        ;
    $scope.formErrorJs = function (error) {
        $scope.busy = true;
        $scope.hide = true;
        let stack = "";
        if (typeof error.stack == "string")
            stack = error.stack.replace(/"/g, "¨").replace(/'/g, "`").replace(/\$/, "");
        let message = "";
        if (typeof error.message == "string")
            message = error.message.replace(/"/g, "¨").replace(/'/g, "`").replace(/\$/, "");
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbErroJs,
            method: "POST",
            data: {
                txtBrowse: btoa(stack),
                errorMsg: message,
                onde: $scope.stateVar.router.stateService.current.url
            },
            crossDomain: true,
            xhrFields: {
                widthCredentials: true
            }
        }).then(function (response) {
            console.log("a resposta do error");
            $scope.busy = false;
            $scope.hide = true
        }, function (responseError) {
            $scope.errRetInt(responseError);
            throw new Error(`Error ao tentar enviar o error...`);
        }).catch(function (error) {
            throw new Error(`Error ao enviar o error...`);
        })
    }
        ;
    $scope.formRegRating = function () {
        $scope.busy = true;
        $scope.hide = true;
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbRegRating,
            method: "POST",
            data: {},
            crossDomain: true,
            xhrFields: {
                widthCredentials: true
            }
        }).then(function (response) {
            console.log("a resposta do error");
            $scope.busy = false;
            $scope.hide = true;
            const data = response.data;
            dataRegRating = data.DADOS[0].TEMREGRATING
        }, function (responseError) {
            $scope.errRetInt(responseError);
            throw new Error(`Error ao tentar enviar o error...`);
        }).catch(function (error) {
            throw new Error(`Error ao enviar o error...`);
        })
    }
        ;
    $scope.formSend = function () {
        $scope.busy = true;
        $scope.hide = true;
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
            method: "POST",
            data: this.formData,
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            $scope.hideLoaderMain = true;
            $scope.infinite_scroll_kill = false;
            $scope.start_count = "";
            $scope.end_count = "";
            $scope.items = "";
            $scope.items = [];
            for (var item in response.data)
                $scope.dados[item] = response.data[item];
            $scope.busy = false;
            $scope.hide = true;
            if ($scope.dados.CONTROLE.STATUS === 0) {
                $scope.infinite_scroll_kill = true;
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.dados.CONTROLE.REDIRECIONA === 1 && $scope.dados.CONTROLE.CAMINHO === "")
                    $window.scrollTo(0, 0);
                if ($scope.dados.CONTROLE.REDIRECIONA === 2 && $scope.dados.CONTROLE.CAMINHO === "") {
                    $window.scrollTo(0, 0);
                    angular.element("#modalResposta").modal("show");
                    $scope.alertShowAll = true
                }
                if ($scope.dados.CONTROLE.REDIRECIONA === 1 && $scope.dados.CONTROLE.CAMINHO !== "")
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            } else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.dados.CONTROLE.CAMINHO === "") {
                $scope.formData = {};
                $scope.infinite_scroll_kill = false;
                $scope.start_count = "";
                $scope.end_count = "";
                $scope.items = "";
                $scope.items = [];
                $scope.info_card = {};
                $window.scrollTo(0, 0);
                $scope.panelOpen(null, false);
                $scope.execute(1, 10)
            } else if ($scope.dados.CONTROLE.STATUS === 2 && $scope.dados.CONTROLE.CAMINHO === "") {
                $window.scrollTo(0, 0);
                $scope.formData.ID_RESERVA = item.ID_RESERVA;
                $scope.formData.txtAcao = 7;
                $scope.formSend()
            }
            if ($scope.dados.CONTROLE.DIAS_VISITA) {
                $scope.formData.dateRangeEnd = null;
                $scope.formData.dateRangeEnd = "";
                $scope.formData.dateRangeEndTela = ""
            }
            $scope.formSignUP = false;
            $scope.form1Show = false
        }).catch(function (responseError) {
            $scope.hideLoaderMain = true;
            $scope.errRetInt(responseError)
        }),
            function (response) { }
    }
        ;
    $scope.injecaoLimpezaComponenteVistante = function () {
        $scope.paramHeaders = {}
    }
        ;
    $scope.formAjax = function (campo_qtd, ...funcoes) {
        if ($scope.componenteLoader.progressBar) {
            scop.componenteLoader.progressBar.set(0, "");
            scop.componenteLoader.msnLoader = "Enviando"
        }
        $scope.modalOn = true;
        $scope.campo_qtd = campo_qtd;
        $scope.busy = true;
        $scope.hide = true;
        try {
            $http({
                url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                method: "POST",
                data: this.formData,
                crossDomain: true,
                xhrFields: {
                    withCredentials: true
                }
            }).then(function (response) {
                if ($scope.componenteLoader.progressBar)
                    $scope.componenteLoader.progressBar.set(100, "");
                $scope.hideLoaderMain = true;
                $("#contatoModal").modal("hide");
                for (var item in response.data)
                    $scope.dados[item] = response.data[item];
                $scope.busy = false;
                $scope.hide = true;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else {
                    try {
                        if (funcoes !== undefined)
                            for (i in funcoes)
                                $scope[funcoes[i]]()
                    } catch (error) {
                        if ($scope.componenteLoader.progressBar)
                            $scope.renderModalLoader();
                        console.log("error: ", error)
                    }
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "0") {
                        $scope.alertShowAll = true;
                        $scope.panel = $scope.dados.ALERTA.PANEL;
                        angular.element("#modalResposta").modal("show");
                        $scope.count = 1;
                        if ($scope.dados.ALERTA.LIMPEZA == 0 && $scope.formData[item] != undefined || $scope.formData[item] != null && $scope.campo_qtd != undefined || $scope.campo_qtd != null)
                            for (var item in $scope.formData)
                                $scope.limpaCampos($scope.campo_qtd, $scope.formData[item])
                    }
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                        $window.scrollTo(0, 0);
                    if ($scope.dados.ALERTA && ($scope.dados.ALERTA.STARTDATE == "1" || $scope.dados.ALERTA.ATUALIZAINFOCARDRESERVAS == "1")) {
                        if ($scope.dados.ALERTA.STARTDATE == "1")
                            $scope.startDate();
                        if ($scope.dados.ALERTA.ATUALIZAINFOCARDRESERVAS == "1")
                            $scope.carrega_reservas_card = $scope.dados.CARREGARESERVASATUALIZAINFOCARDRECURSOS
                    }
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.RENDERCALENDAR == "1")
                        $scope.renderFullCalendar();
                    if (response.data.ALERTA && Array.isArray(response.data.ALERTA.RESPOSTA) && !!response.data.ALERTA.RESPOSTA.match(/Registro efetuado com sucesso/) && scop.stateVar.router.stateProvider.$get().current.name == "psq_consumo_leitura")
                        rating(0);
                    if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $scope.dados.CONTROLE.STATUS = 1;
                        $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        $scope.promptReload = false;
                        $scope.alertShowAll = false;
                        $scope.modalAlertShow = true
                    }
                    if ($scope.componenteLoader.progressBar)
                        $scope.renderModalLoader()
                }
            }, function (resp) {
                if (resp.status !== 200 && $scope.componenteLoader.progressBar) {
                    scop.renderModalLoader();
                    scop.uploadFoto = function () {
                        return
                    }();
                    scop.errRetInt(resp)
                }
            }, function (evt) {
                if ($scope.componenteLoader.progressBar) {
                    $scope.componenteLoader.aparecerLoader = true;
                    $scope.componenteLoader.progressBar.set(parseInt(60 * evt.loaded / evt.total), "");
                    if (parseInt(60 * evt.loaded / evt.total) >= 50)
                        $scope.componenteLoader.bloquearCancelar = true;
                    if (parseInt(60 * evt.loaded / evt.total) === 60)
                        $scope.componenteLoader.processoCold()
                }
            }).catch(function (responseError) {
                $scope.hideLoaderMain = true;
                if ($scope.componenteLoader.progressBar)
                    $scope.renderModalLoader();
                $scope.errRetInt(responseError)
            }),
                function (response) {
                    if ($scope.componenteLoader.progressBar)
                        $scope.renderModalLoader();
                    $scope.busy = true
                }
        } catch (error) {
            if ($scope.componenteLoader.progressBar)
                $scope.renderModalLoader();
            $scope.formErrorJs(error);
            $scope.errRet(true)
        }
    }
        ;
    $scope.abreRastreio = function (cod, clinha) {
        if (AppMobile === true)
            if (device.platform == "iOS") {
                var openlink = "https://www2.correios.com.br/sistemas/rastreamento/default.cfm?objetos=" + cod;
                cordova.InAppBrowser.open(openlink, "_system", "clearsessioncache=yes,clearcache=yes")
            } else {
                var pageContent = "<html><head></head><body>" + '<form id="rastreioForm" action="https://www2.correios.com.br/sistemas/rastreamento/ctrl/ctrlRastreamento.cfm" method="post">' + '<input type="hidden" id="acao" name="acao" value="">' + '<input type="hidden" id="objetos" name="objetos" value="' + cod + '">' + "</form>" + '<script>document.getElementById("rastreioForm").submit();\x3c/script>' + "</body></html>";
                var pageContentUrl = "data:text/html;base64," + btoa(pageContent);
                cordova.InAppBrowser.open(pageContentUrl, "_blank", "clearsessioncache=no,clearcache=no")
            }
        else if (cod.length > 0) {
            wwidth = 800;
            wheight = 600;
            wleft = 0;
            wtop = 0;
            var attr = "left=" + wleft + ",top=" + wtop + ",resizable=yes,scrollbars=yes,width=" + wwidth + ",height=" + wheight;
            Report = window.open(RemoteURL + "inicio.cfm?instance=" + clinha, "_blank", attr)
        }
    }
        ;
    $scope.openTel = function (openlink) {
        if (AppMobile == true) {
            var openlink = String(openlink);
            openlink = openlink.replace(")", "");
            openlink = openlink.replace("(", "");
            openlink = openlink.replace("+", "");
            openlink = openlink.replace("_", "");
            openlink = openlink.replace("-", "");
            openlink = openlink.replace(",", "");
            openlink = openlink.replace(".", "");
            openlink = openlink.replace(";", "");
            openlink = openlink.replace(":", "");
            openlink = openlink.replace("|", "");
            openlink = openlink.replace("!", "");
            openlink = openlink.replace("@", "");
            openlink = openlink.replace("#", "");
            openlink = openlink.replace("$", "");
            openlink = openlink.replace("%", "");
            openlink = openlink.replace("&", "");
            openlink = openlink.replace("*", "");
            openlink = openlink.replace("<", "");
            openlink = openlink.replace(">", "");
            if (device.platform == "Android") {
                openlink = "tel://" + openlink;
                cordova.InAppBrowser.open(openlink, "_system")
            } else if (device.platform == "iOS") {
                openlink = "tel:" + openlink;
                cordova.InAppBrowser.open(openlink, "_system")
            }
        }
    }
        ;
    $scope.fileXHRDownload = function (link, fnome, fmime, direct) {
        var blob = null;
        var xhr = new XMLHttpRequest;
        if (direct) {
            caminho = link;
            xhr.open("GET", caminho)
        } else {
            caminho = RemoteURL + "inicio.cfm?instance=" + link;
            xhr.open("POST", caminho)
        }
        xhr.responseType = "blob";
        xhr.onload = function () {
            if (xhr.status == 200) {
                var DataBlob = xhr.response;
                if (AppMobile == true)
                    window.resolveLocalFileSystemURL(locapa, function (dir) {
                        dir.getFile(fnome, {
                            create: true
                        }, function (file) {
                            file.createWriter(function (fileWriter) {
                                fileWriter.onwriteend = function () {
                                    cordova.plugins.fileOpener2.open(file.nativeURL, fmime)
                                }
                                    ;
                                fileWriter.onerror = function (e) { }
                                    ;
                                fileWriter.write(DataBlob)
                            })
                        })
                    }, function (err) {
                        console.log("Error Resolving Location:");
                        if (device.platform == "Android")
                            locapa = cordova.file.externalApplicationStorageDirectory;
                        else if (device.platform == "iOS")
                            locapa = cordova.file.documentsDirectory;
                        else
                            locapa = cordova.file.documentsDirectory;
                        LimpaDir()
                    });
                else {
                    var URL = window.URL || window.webkitURL;
                    let downloadUrl = URL.createObjectURL(DataBlob);
                    let a = document.createElement("a");
                    if (typeof a.download === "undefined")
                        window.location = downloadUrl;
                    else {
                        var blob = new Blob([this.response], {
                            type: fmime
                        });
                        a.style = "display: none";
                        document.body.appendChild(a);
                        a.href = downloadUrl;
                        a.download = fnome;
                        a.click();
                        setTimeout(function () {
                            URL.revokeObjectURL(downloadUrl)
                        }, 100)
                    }
                }
            } else
                $scope.mensagemDeErroEmModal("Erro Inesperado ao acessar os dados: " + xhr.status.toString(), "danger");
            $scope.ThisIndex = "";
            $scope.$apply()
        }
            ;
        xhr.onerror = function (progressxhr) {
            $scope.mensagemDeErroEmModal("Erro Inesperado ao acessar os dados, verifique seu acesso á Internet.", "danger");
            $scope.ThisIndex = "";
            $scope.$apply()
        }
            ;
        xhr.send()
    }
        ;
    $scope.setSystemOnLink = function (mime, link) {
        return mime
    }
        ;
    $scope.openDoc = function (link, fmime, fnome, openlink, idx, confirma = true) {
        $scope.ThisIndex = idx;
        $scope.ckdLink = link;
        if (AppMobile == true)
            try {
                rating();
                if (openlink.length > 0) {
                    if (!openlink.match(/(https|http|ftp|ftps):\/\/.*/))
                        openlink = "https://" + openlink;
                    if (openlink.substring(0, 32) == "https://www.brcondominio.com.br/" || !confirma || confirm("Você solicitou um conteúdo de Internet fora do BRCondonmínio e será redirecionado, Deseja continuar?"))
                        if (fmime == "system" || openlink.match(/(http|ftp):\/\/.*/))
                            cordova.InAppBrowser.open(openlink, "_system", "clearsessioncache=no,clearcache=no");
                        else
                            cordova.InAppBrowser.open(openlink, "_blank", "clearsessioncache=no,clearcache=no");
                    $scope.ThisIndex = ""
                } else if (typeof plugins["cordova-plugin-file-transfer"] == "undefined")
                    $scope.fileXHRDownload(link, fnome, fmime, false);
                else {
                    var fileTransfer = new FileTransfer;
                    fileTransfer.download(RemoteURL + "inicio.cfm?instance=" + link, locapa + fnome, function (entry) {
                        try {
                            cordova.plugins.fileOpener2.open(locapa + fnome, fmime, {
                                error: function (e) {
                                    alert("open error, status: " + e.status + ", message: " + e.message);
                                    $scope.ThisIndex = "";
                                    $scope.$apply()
                                },
                                success: function (e) {
                                    $scope.ThisIndex = "";
                                    $scope.$apply()
                                }
                            })
                        } catch (ee) {
                            $scope.ThisIndex = "";
                            alert(ee.message)
                        }
                    }, function (error) {
                        $scope.ThisIndex = "";
                        alert("download error, source: " + error.source + ", target: " + error.target + ", error code: " + error.code + ", " + error.http_status + ", " + error.body)
                    }, false)
                }
            } catch (e) {
                $scope.ThisIndex = "";
                alert(e.message)
            }
        else
            try {
                if (openlink.length > 0) {
                    if (openlink.substring(0, 32) == "https://www.brcondominio.com.br/" || (confirma ? confirm("Deseja abrir um link externo") : true)) {
                        wwidth = screen.availWidth;
                        wheight = screen.availHeight;
                        wleft = 0;
                        wtop = 0;
                        if (!openlink.match(/(https|http|ftp|ftps):\/\/.*/))
                            openlink = "https://" + openlink;
                        var attr = "left=" + wleft + ",top=" + wtop + ",resizable=yes,scrollbars=yes,width=" + wwidth + ",height=" + wheight;
                        window.open(openlink, "_blank", attr)
                    }
                    $scope.ThisIndex = ""
                } else if (/ipad|iphone|ipod/i.test(window.navigator.userAgent) && !window.MSSteam) {
                    if (confirm("Não é possível baixar arquivos utilizando navegadores no IOS. Deseja instalar o APP do BRCondomínio para resolver esta limitação?")) {
                        wwidth = screen.availWidth;
                        wheight = screen.availHeight;
                        wleft = 0;
                        wtop = 0;
                        var attr = "left=" + wleft + ",top=" + wtop + ",resizable=yes,scrollbars=yes,width=" + wwidth + ",height=" + wheight;
                        window.open("https://itunes.apple.com/br/app/brcondominio/id1441227069?mt=8", "_blank", attr)
                    }
                    $scope.ThisIndex = ""
                } else
                    $scope.fileXHRDownload(link, fnome, fmime, false)
            } catch (error) {
                console.log(error);
                $scope.ThisIndex = ""
            }
    }
        ;
    $scope.openDocDirect = function (link, fmime, fnome, openlink, idx) {
        $scope.ThisIndex = idx;
        $scope.ckdLink = link;
        if (AppMobile == true)
            try {
                if (openlink.length > 0) {
                    if (openlink.substring(0, 32) == "https://www.brcondominio.com.br/" || confirm("Você solicitou um conteúdo de Internet fora do BRCondonmínio e será redirecionado, Deseja continuar?"))
                        if (fmime == "system" || openlink.match(/(http|ftp):\/\/.*/))
                            cordova.InAppBrowser.open(openlink, "_system", "clearsessioncache=no,clearcache=no");
                        else
                            cordova.InAppBrowser.open(openlink, "_blank", "clearsessioncache=no,clearcache=no");
                    $scope.ThisIndex = ""
                } else
                    $scope.fileXHRDownload(link, fnome, fmime, true)
            } catch (e) {
                $scope.ThisIndex = "";
                alert(e.message)
            }
        else
            try {
                if (openlink.length > 0) {
                    if (openlink.substring(0, 32) == "https://www.brcondominio.com.br/" || confirm("Deseja abrir um link externo")) {
                        wwidth = screen.availWidth;
                        wheight = screen.availHeight;
                        wleft = 0;
                        wtop = 0;
                        var attr = "left=" + wleft + ",top=" + wtop + ",resizable=yes,scrollbars=yes,width=" + wwidth + ",height=" + wheight;
                        window.open(openlink, "_blank", attr)
                    }
                    $scope.ThisIndex = ""
                } else if (/ipad|iphone|ipod/i.test(window.navigator.userAgent) && !window.MSSteam) {
                    if (confirm("Não é possível baixar arquivos utilizando navegadores no IOS. Deseja instalar o APP do BRCondomínio para resolver esta limitação?")) {
                        wwidth = screen.availWidth;
                        wheight = screen.availHeight;
                        wleft = 0;
                        wtop = 0;
                        var attr = "left=" + wleft + ",top=" + wtop + ",resizable=yes,scrollbars=yes,width=" + wwidth + ",height=" + wheight;
                        window.open("https://itunes.apple.com/br/app/brcondominio/id1441227069?mt=8", "_blank", attr)
                    }
                    $scope.ThisIndex = ""
                } else
                    $scope.fileXHRDownload(link, fnome, fmime, true)
            } catch (error) {
                console.log(error);
                $scope.ThisIndex = ""
            }
    }
        ;
    $scope.mensagemDeErroEmModal = function (text, tipo = "warning") {
        if (scop.dados.ALERTA === undefined)
            scop.dados.ALERTA = {};
        scop.alertShowAll = true;
        scop.dados.ALERTA.MODAL = "0";
        scop.dados.ALERTA.MENSAGEM = tipo;
        scop.dados.ALERTA.RESPOSTA = "<h4>" + text + "<h4>\r\n                                          <div><button class='btn btn-dark' type='button'\r\n                                           data-dismiss='modal' aria-hidden='true'\r\n                                            onclick=''>FECHAR</button></p><br>";
        $timeout(() => {
            $scope.$apply();
            angular.element("#modalResposta").modal("show")
        }
            , 1E3)
    }
        ;
    $scope.mensagemDeSimNaoModal = function (text, tipo = "warning", _acao) {
        if (scop.dados.ALERTA === undefined)
            scop.dados.ALERTA = {};
        scop.alertShowAll = true;
        scop.dados.ALERTA.MODAL = "0";
        scop.dados.ALERTA.MENSAGEM = tipo;
        scop.dados.ALERTA.RESPOSTA = "<h4>" + text + `<h4>                                          <div class="ng-scope" style="text-align: center;">\n                                            <button \n                                                id="idFecharModalSimNao"\n                                                class="btn btn-success"\n                                                data-dismiss="modal"\n                                                aria-hidden="true"\n                                                style="margin: 15px"\n                                                >Sim</button>\n                                            <button class='btn btn-dark' type='button'\n                                                    data-dismiss='modal' aria-hidden='true'\n                                            onclick=''>Não</button></p><br>`;
        $timeout(() => {
            $scope.$apply();
            angular.element("#modalResposta").modal("show");
            $("#modalResposta").on("shown.bs.modal", function () {
                document.getElementById("idFecharModalSimNao").addEventListener("click", _acao);
                $("#modalResposta").on("hidden.bs.modal", function () {
                    $("#modalResposta").off("shown.bs.modal");
                    $("#modalResposta").off("hidden.bs.modal")
                })
            })
        }
            , 1E3)
    }
        ;
    $scope.cordovaCopyFile2 = function (localOrigem, nomeArquivo, dirDestino, mimeType) {
        try {
            window.resolveLocalFileSystemURL(localOrigem, function (arquivOrigem) {
                cordova.plugins.fileOpener2.open(arquivOrigem.nativeURL, mimeType, {
                    error: function (e) {
                        $scope.mensagemDeErroEmModal("Algum problema ocorreu ao tentar abrir o arquivo. Tente outro arquivo.")
                    },
                    success: function (e) { }
                })
            }, function (err) {
                console.log(err);
                $scope.mensagemDeErroEmModal("Diretorio destino não encontrado")
            })
        } catch (error) {
            $scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo. Por favor, certifique-se que o mesmo seja um arquivo ou que não esteja corrompido.")
        }
    }
        ;
    $scope.cordovaCopyFile = function (localOrigem, nomeArquivo, dirDestino, mimeType) {
        try {
            window.resolveLocalFileSystemURL(localOrigem, function (arquivOrigem) {
                window.resolveLocalFileSystemURL(dirDestino, function (dirDestino) {
                    arquivOrigem.copyTo(dirDestino, nomeArquivo, function (res) {
                        cordova.plugins.fileOpener2.open(res.nativeURL, mimeType, {
                            error: function (e) {
                                $scope.mensagemDeErroEmModal("Algum problema ocorreu ao tentar abrir o arquivo. Tente outro arquivo.")
                            },
                            success: function (e) { }
                        })
                    }, function (error) {
                        $scope.mensagemDeErroEmModal("Não foi possível completar o processo de abertura. Tente um arquivo diferente.")
                    })
                }, function () {
                    $scope.mensagemDeErroEmModal("Diretorio destino não encontrado")
                })
            }, function () {
                $scope.mensagemDeErroEmModal("Arquivo não encontrado")
            })
        } catch (error) {
            $scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo. Talvez o mesmo esteja corrompido.")
        }
    }
        ;
    $scope.sendEmail = function (crypto) {
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + crypto,
            method: "GET",
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            if (response.data.CONTROLE.STATUS === 0) {
                $scope.infinite_scroll_kill = true;
                $scope.busy = false;
                $scope.loaded = true;
                if (response.data.CONTROLE.REDIRECIONA === 1 && response.data.CONTROLE.CAMINHO === "" && response.data.CONTROLE.STATUS === 0) {
                    $scope.dados.CONTROLE.TIPO_MENSAGEM = response.data.CONTROLE.TIPO_MENSAGEM;
                    $scope.dados.CONTROLE.RESPOSTA = response.data.CONTROLE.RESPOSTA;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true;
                    $("#contatoModal").modal("hide");
                    $window.scrollTo(0, 0)
                }
            } else if (response.data.CONTROLE.STATUS === 1 && response.data.CONTROLE.CAMINHO === "") {
                $scope.formData = {};
                $scope.infinite_scroll_kill = false;
                $scope.start_count = "";
                $scope.end_count = "";
                $scope.items = "";
                $scope.items = [];
                $scope.info_card = {};
                $scope.modalAlertShow = false;
                $window.scrollTo(0, 0);
                $scope.panelOpen(null, false);
                $scope.execute(1, 10)
            }
            rating();
            $scope.formSignUP = false;
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true
            }
        }).catch(function (responseError) {
            $scope.errRetInt(responseError)
        }),
            function (response) { }
    }
        ;
    $scope.SideBarFold = function () {
        $scope.SBF === true ? $scope.SBF = false : $scope.SBF = true
    }
        ;
    $scope.hideMenu = function () {
        $window.scrollTo(0, 0);
        setTimeout(function () {
            $('[data-toggle="tooltip"]').tooltip();
            $("body").removeClass("sidebar-open");
            $(".backdrop-sidebar").remove()
        }, 400)
    }
        ;
    function settingVariables() {
        $scope.totaldbCryptos = 1;
        for (key in $scope.dados.CONTROLE) {
            if (key.substr(0, 20) == "KEY_VALUE_COMPONENTE") {
                window["dbCryptoINS" + key.substr(20, 21)] = $scope.dados.CONTROLE[key];
                $scope.totaldbCryptos += 1
            }
            if (key.substr(0, 13) == "KEY_VALUE_JSN")
                window["dbCryptoJSN" + key.substr(13, 14)] = $scope.dados.CONTROLE[key]
        }
    }
    $scope.setCryptoVar = function (id, id_ins) {
        items = "";
        $scope.items = "";
        $scope.items = [];
        $scope.info_card = {};
        detalhes = "";
        $scope.detalhes = "";
        $scope.detalhes = [];
        $scope.start_count = "";
        $scope.end_count = "";
        $scope.infinite_scroll_kill = false;
        $scope.url_execute = "";
        $scope.view_box = false;
        $scope.panel = 1;
        $scope.insert_box = false;
        $scope.promptReload = false;
        $scope.hide = true;
        $scope.fimRegistros = false;
        $scope.fimRegistros_detalhe = false;
        if (id !== null)
            dbCrypto = $scope.componentes[id];
        else
            dbCrypto = "";
        if (id_ins !== null)
            dbCryptoINS = $scope.componentes[id_ins];
        else
            dbCryptoINS = ""
    }
        ;
    $scope.iniciaisAvatar = function (text) {
        let array = text.split(" ");
        let primeiraLetra = array[0].slice(0, 1);
        let segundaLetra = array[array.length - 1].slice(0, 1);
        return primeiraLetra + segundaLetra
    }
        ;
    $scope.adicionaAvatar = function (fotoAvatar) {
        if (document.getElementsByClassName("topbar__avatar"))
            angular.element(document.getElementsByClassName("topbar__avatar")).remove();
        if (fotoAvatar)
            angular.element(document.getElementsByClassName("topbar-btn")[3]).append(`\n                <div class="topbar__avatar">\n                    <img src="${RemoteURL}inicio.cfm?instance=${fotoAvatar}"/>\n                </div>`);
        else
            angular.element(document.getElementsByClassName("topbar-btn")[3]).append(`\n                <div class="topbar__avatar">\n                    <div class='topbar__avatar-iniciais'>${$scope.iniciaisAvatar($scope.usuarioLogado)}</div>\n                </div>`)
    }
        ;
    $scope.getCrypto = function (toCrypt, act, objTrocaPush) {
        items = "";
        dbCrypto = "";
        dbCryptoINS = "";
        $scope.items = "";
        $scope.items = [];
        $scope.info_card = {};
        detalhes = "";
        $scope.detalhes = "";
        $scope.detalhes = [];
        $scope.start_count = "";
        $scope.end_count = "";
        $scope.infinite_scroll_kill = false;
        $scope.url_execute = "";
        $scope.view_box = false;
        $scope.panel = 1;
        $scope.insert_box = false;
        $scope.promptReload = false;
        $scope.hide = true;
        $scope.hideLoaderMain = false;
        $scope.fimRegistros = false;
        $scope.fimRegistros_detalhe = false;
        $scope.limparBiscoitos();
        if (act === "undefined" || act === undefined || act === false || act === null) {
            let dataCrypto = {
                key: toCrypt
            };
            if (objTrocaPush || typeof objTrocaPush !== "undefined")
                dataCrypto = {
                    key: toCrypt,
                    area_push: objTrocaPush.area,
                    area_id_push: objTrocaPush.area_id,
                    area_local_push: objTrocaPush.area_local,
                    message_id_push: objTrocaPush.message_id
                };
            $http({
                url: RemoteURL + "index_jsn.cfm",
                method: "POST",
                data: dataCrypto,
                crossDomain: true,
                xhrFields: {
                    withCredentials: true
                }
            }).then(async function (response) {
                $scope.dados = await response.data;
                try {
                    if ($scope.dados.CONTROLE.STATUS === 1 && $scope.dados.CONTROLE.REDIRECIONA === 0) {
                        $scope.dados.startCount = [];
                        $scope.dados.endCount = [];
                        $scope.cli_id = $scope.dados.CONTROLE.CLI_ID;
                        $scope.fuso = $scope.dados.CONTROLE.FUSO;
                        $scope.fusoUTC = $scope.dados.CONTROLE.FUSOUTC;
                        $scope.und_nome = $scope.dados.CONTROLE.UND_NOME;
                        $scope.nome_cliente = $scope.dados.CONTROLE.NOME_CLIENTE;
                        $scope.sigla = $scope.dados.CONTROLE.SIGLA;
                        $scope.cpfcnpj_cliente = $scope.dados.CONTROLE.CPFCNPJ_CLIENTE;
                        $scope.usuario_unidade = $scope.dados.CONTROLE.USUARIO_UNIDADE;
                        $scope.cidade_cliente = $scope.dados.CONTROLE.CIDADE_CLIENTE;
                        $scope.uf_cliente = $scope.dados.CONTROLE.UF_CLIENTE;
                        $scope.ddd_cliente = $scope.dados.CONTROLE.DDD_CLIENTE;
                        $scope.fone_cliente = $scope.dados.CONTROLE.FONE_CLIENTE;
                        $scope.site_cliente = $scope.dados.CONTROLE.SITE_CLIENTE;
                        $scope.email_cliente = $scope.dados.CONTROLE.EMAIL_CLIENTE;
                        $scope.email_unidade = $scope.dados.CONTROLE.EMAIL_LOGIN;
                        $scope.tel_login = $scope.dados.CONTROLE.TEL_LOGIN;
                        $scope.contato_cliente = $scope.dados.CONTROLE.CONTATO_CLIENTE;
                        $scope.cep_cliente = $scope.dados.CONTROLE.CEP_CLIENTE;
                        $scope.endereco_cliente = $scope.dados.CONTROLE.ENDERECO_CLIENTE;
                        $scope.bairro_cliente = $scope.dados.CONTROLE.BAIRRO_CLIENTE;
                        $scope.localidade = $scope.dados.CONTROLE.LOCALIDADE;
                        dbLogOut = $scope.dados.CONTROLE.KEY_VALUE_LOGOUT;
                        dbTrocaSenha = $scope.dados.CONTROLE.KEY_VALUE_ALTERAR_SENHA;
                        dbTrocaUnidade = $scope.dados.CONTROLE.KEY_VALUE_TROCA_UNIDADE;
                        dbErroJs = $scope.dados.CONTROLE.KEY_VALUE_ERROR_JS;
                        dbEncaminhaBrc2 = $scope.dados.CONTROLE.KEY_VALUE_ENCAMINHA_BRC2;
                        dbRegRating = $scope.dados.CONTROLE.KEY_VALUE_REG_RATING;
                        dataRegRating = $scope.dados.CONTROLE.DATA_REG_RATING;
                        $scope.dbTrocaUnidadeTotal = $scope.dados.CONTROLE.TROCA_UNIDADE_TOTAL;
                        if ($scope.dbTrocaUnidadeTotal <= 1)
                            angular.element(document.getElementsByClassName("dropdown-item")[1]).remove();
                        $scope.usuarioLogado = $scope.dados.CONTROLE.USUARIO_LOGADO;
                        $scope.temAcesso = $scope.dados.CONTROLE.TEM_ACESSO;
                        $scope.avatar = $scope.dados.CONTROLE.KEY_VALUE_AVATAR;
                        $scope.iniciaisAvatar($scope.usuarioLogado);
                        $scope.adicionaAvatar($scope.dados.CONTROLE.KEY_VALUE_AVATAR);
                        localStorage.removeItem("tmpTokenRed");
                        localStorage.removeItem("tmpTokenUuid");
                        localStorage.removeItem("tmpProd");
                        $scope.elemSidebar = $scope.dados.ELEM_SIDEBAR;
                        $scope.lugares_redirecionar_diretorio_arq = [{
                            local: "psq_ocorrencia_resposta",
                            ambiente: 1,
                            icone_label: '<i class="fas fa-list-alt define_tamanho_icone_diretorio_transf" ></i><strong class="font-weight-bold define_tamanho_label_diretorio_transf"> Ocorrências</strong>',
                            item: $scope.elemSidebar.filter((e) => e.TAA_ID == 91)[0],
                            paramSend: [null, null, 6],
                            permite_arq_foto: true,
                            qtd_arq: 4,
                            regex_ambiente: /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/,
                            qExecute: 1,
                            execute: function () {
                                $scope.arq_foi_compartilhado = true;
                                $scope.items = [];
                                $scope.start_count = 1;
                                $scope.end_count = 10;
                                $scope.blockNewExecute("configOcorrenciaResposta")
                            },
                            entradaPeloMenu: true,
                            infinite_scroll_kill: false
                        }, {
                            local: "psq_ocorrencias",
                            ambiente: 0,
                            icone_label: '<i class="fas fa-list-alt define_tamanho_icone_diretorio_transf" ></i><strong class="font-weight-bold define_tamanho_label_diretorio_transf"> Ocorrência</strong>',
                            item: $scope.elemSidebar.filter((e) => e.TAA_ID == 32)[0],
                            paramSend: [null, null, 3],
                            permite_arq_foto: false,
                            qtd_arq: 4,
                            regex_ambiente: /.png$|.jpeg$|.jpg$|.gif$|/,
                            qExecute: 1,
                            execute: function () {
                                $scope.arq_foi_compartilhado = true;
                                $scope.items = [];
                                $scope.start_count = 1;
                                $scope.end_count = 10;
                                $scope.blockNewExecute("configOcorrencias")
                            },
                            entradaPeloMenu: true,
                            infinite_scroll_kill: false
                        }, {
                            local: "psq_consumo_leitura",
                            ambiente: 1,
                            icone_label: '<i class="fa fa-layer-group define_tamanho_icone_diretorio_transf" ></i><strong class="font-weight-bold define_tamanho_label_diretorio_transf"> Consumo Leitura</strong>',
                            item: $scope.elemSidebar.filter((e) => e.TAA_ID == 14)[0],
                            paramSend: [null, null, 5],
                            permite_arq_foto: false,
                            qtd_arq: 1,
                            regex_ambiente: /.png$|.jpeg$|.jpg$|.gif$|/,
                            qExecute: 0,
                            execute: function () {
                                $scope.arq_foi_compartilhado = true;
                                $scope.items = [];
                                $scope.start_count = 1;
                                $scope.end_count = 10;
                                $scope.blockExecute(1, 10, $scope.scrollValue)
                            },
                            entradaPeloMenu: false,
                            infinite_scroll_kill: true
                        }, {
                            local: "psq_documentos_administracao",
                            ambiente: 1,
                            icone_label: '<i class="far fa-file define_tamanho_icone_diretorio_transf" ></i><strong class="font-weight-bold define_tamanho_label_diretorio_transf"> Documentos</strong>',
                            item: $scope.elemSidebar.filter((e) => e.TAA_ID == 110)[0],
                            paramSend: [null, null, 5],
                            permite_arq_foto: true,
                            qtd_arq: 1,
                            regex_ambiente: /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/,
                            qExecute: 1,
                            execute: function () {
                                $scope.arq_foi_compartilhado = true;
                                $scope.componenteAtual.reestabeleceDados()
                            },
                            entradaPeloMenu: false,
                            infinite_scroll_kill: false
                        }, {
                            local: "psq_comunicados",
                            ambiente: 1,
                            icone_label: '<i class="fas fa-bullhorn define_tamanho_icone_diretorio_transf" ></i><strong class="font-weight-bold define_tamanho_label_diretorio_transf"> Comunicados</strong>',
                            item: $scope.elemSidebar.filter((e) => e.TAA_ID == 113)[0],
                            paramSend: [null, null, 5],
                            permite_arq_foto: true,
                            qtd_arq: 1,
                            regex_ambiente: /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/,
                            qExecute: 1,
                            execute: function () {
                                $scope.arq_foi_compartilhado = true;
                                $scope.componenteAtual.reestabeleceDados()
                            },
                            entradaPeloMenu: true,
                            infinite_scroll_kill: false
                        }];
                        $scope.menuSidebar = $scope.dados.MENU_SIDEBAR;
                        $scope.componentes = $scope.dados.COMPONENTES;
                        try {
                            if ($scope.fusoUTC !== undefined)
                                moment.tz.setDefault($scope.setFusoDoBanco[$scope.fusoUTC.toString()])
                        } catch (error) {
                            console.log("Erro: " + error)
                        }
                        $scope.hideLoaderMain = true;
                        localStorage.chkDisconnect = "false";
                        let lista_rotas_permanentes = ["", "inicio", "cadastro_edt", "trocar_senha", "trocar_unidade", "state_go_to_the_page", "psq_sobre"];
                        let listaDeleteRota = Object.keys($state.router.stateRegistry.states).filter((valore) => {
                            return lista_rotas_permanentes.indexOf(valore) == -1
                        }
                        );
                        for (let toDelete of listaDeleteRota)
                            delete $state.router.stateRegistry.states[toDelete];
                        $scope.matadoresDeScroll = [];
                        $scope.componentePronto = [];
                        for (let i = 0; i < $scope.elemSidebar.length; i++)
                            if (typeof $state.router.stateRegistry.states[scop.elemSidebar[i]["TAA_ROTA"]] == "undefined") {
                                $scope.matadoresDeScroll[scop.elemSidebar[i]["TAA_ROTA"]] = true;
                                $scope.componentePronto[scop.elemSidebar[i]["TAA_ROTA"]] = false;
                                $state.router.stateProvider.state($scope.elemSidebar[i]["TAA_ROTA"], {
                                    url: "/" + $scope.elemSidebar[i]["TAA_ROTA"],
                                    reload: true,
                                    params: {
                                        provider: null,
                                        db1: null,
                                        db2: null,
                                        filter: null
                                    },
                                    templateUrl: function ($stateParams) {
                                        try {
                                            items = "";
                                            $("#ui_view").empty();
                                            let menuID = $stateParams.db1;
                                            let nome_js_css = $scope.elemSidebar[i]["TAA_PAGINA"].split("_psq.html")[0];
                                            $scope.setCryptoVar(menuID);
                                            if (document.getElementById("css_componente") !== null)
                                                document.getElementById("css_componente").remove();
                                            if ($scope.elemSidebar[i]["TAA_JS"] == 1)
                                                includeScript(RemoteURL + nome_js_css + ".js", nome_js_css.split("/")[1]);
                                            if ($scope.elemSidebar[i]["TAA_CSS"] == 1)
                                                cachedCSS(nome_js_css + ".css");
                                            let url = $stateParams.provider;
                                            $scope.componenteAtual = [];
                                            $scope.entrada_componente_arq_diretorio = false;
                                            $scope.arq_foi_compartilhado = false;
                                            $scope.importacao_arq_diretorio = false;
                                            setTimeout(function () {
                                                syncPushTable()
                                            }, 3E3);
                                            return RemoteURL + url
                                        } catch (error) {
                                            $scope.mensagemDeErroEmModal("Erro inesperado...", "danger");
                                            console.log("error ao trocar de rota", error)
                                        }
                                    }
                                })
                            }
                        $scope.modalChamadaLoader(null);
                        $scope.saveJson();
                        if (objTrocaPush || typeof objTrocaPush !== "undefined") {
                            $scope.hideLoaderMain = false;
                            angular.element(() => {
                                $timeout(() => {
                                    $scope.redirecionaCentralMensagens.acaoRedirecionamento(objTrocaPush, $scope.configRedireciona[objTrocaPush.area])
                                }
                                    , 2E3)
                            }
                            )
                        }
                    } else if ($scope.dados.CONTROLE.STATUS == 0 && $scope.dados.CONTROLE.REDIRECIONA == 1)
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString;
                    if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $scope.dados.CONTROLE.STATUS = 1;
                        $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        $scope.promptReload = false;
                        $scope.alertShowAll = false;
                        $scope.modalAlertShow = true
                    }
                } catch (error) {
                    alert("Erro Inesperado!\n\n" + error.message)
                }
            }).catch(function (responseError) {
                if (responseError.status == -1)
                    $window.location = "login.html" + urlQueryString;
                else
                    $scope.errRetInt(responseError);
                $scope.errRet(false)
            }),
                function (errorCallBack) {
                    $scope.errRet(false)
                }
        } else if (menuID == undefined || menuID == null) {
            dbCrypto = "";
            dbCryptoINS = "";
            dbCryptoUP = "";
            dbCryptoDTL = ""
        } else
            for (let i = 1; i <= $scope.totaldbCryptos; i++)
                if (i == menuID) {
                    dbCrypto = window["dbCryptoJSN" + i];
                    dbCryptoINS = window["dbCryptoINS" + i];
                    break
                }
    }
        ;
    $scope.logOut = function () {
        localStorage.removeItem("rmbrStorage");
        localStorage.removeItem("rmbrStorageEmail");
        localStorage.removeItem("lembrar");
        localStorage.removeItem("tmpTokenRed");
        localStorage.removeItem("tmpTokenUuid");
        localStorage.removeItem("tmpProd");
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbLogOut,
            method: "POST",
            data: {
                logout: 1
            },
            crossDomain: true,
            withCredentials: true
        }).then(function (response) {
            $scope.dados = response.data;
            if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1) {
                localStorage.chkDisconnect = "true";
                $timeout(function () {
                    $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 1E3)
            }
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true
            }
        }).catch(function (responseError) {
            $scope.errRetInt(responseError)
        }),
            function (response) { }
    }
        ;
    $scope.goHome = function () {
        try {
            $scope.hideLoaderMain = false;
            if ($scope.AppMobile && $scope.indexver > 3)
                $state.go("inicio", {
                    provider: "index_app.html?AppMobile=" + $scope.indexver,
                    db1: 0,
                    reload: true
                });
            else
                $state.go("inicio", {
                    provider: "index.html",
                    db1: 0,
                    reload: true
                });
            $(".modal-backdrop").fadeOut();
            $("body").removeClass("modal-open")
        } catch (error) {
            console.log("Error na goHome: " + error)
        }
    }
        ;
    $scope.verifica_http_https = function (site) {
        if (site.substring(0, 7) == "http://")
            return site;
        else if (site.substring(0, 8) == "https://")
            return site;
        else
            return "http://" + site
    }
        ;
    $scope.go_to_the_page = function (state_go, provider_go, db1_go, filter_go) {
        state_go = String(state_go);
        provider_go = String(provider_go);
        $state.go(state_go, {
            provider: provider_go,
            db1: db1_go,
            filter: filter_go
        })
    }
        ;
    $scope.openFirstCollapse = function (config) {
        let primeiro = $scope[config]()["id_collapse_aberto"];
        $(primeiro).addClass("show");
        $scope[config]()["ids_collapse_fechados"].map(function (id) {
            $(id).removeClass("show")
        })
    }
        ;
    $scope.txtAcao = 1;
    $scope.medidorCam = "";
    $scope.variaveisTransitorias = {};
    $scope.novaDados = {};
    Object.defineProperty($scope.novaDados, "startCount", {
        value: [],
        writable: true
    });
    Object.defineProperty($scope.novaDados, "endCount", {
        value: [],
        writable: true
    });
    Object.defineProperty($scope.novaDados, "limpezaDados", {
        value: function () {
            const elementos = Object.keys($scope.novaDados);
            for (elemento of elementos)
                if (!/^endCount$|^startCount$|^limpezaDados$|^setEndStartCount$/.test(elemento.toLowerCase()))
                    delete $scope.novaDados[elemento]
        }
    });
    Object.defineProperty($scope.novaDados, "setEndStartCount", {
        value: function (data = "DADOS", start = 1, end = 10) {
            $scope.novaDados.startCount[data] = start;
            $scope.novaDados.endCount[data] = end
        }
    });
    Object.defineProperty($scope.novaDados, "cleanEndStartCount", {
        value: function () {
            $scope.novaDados.startCount = [];
            $scope.novaDados.endCount = [];
            $scope.novaDados.startCount["DADOS"] = 1;
            $scope.novaDados.endCount["DADOS"] = 10
        }
    });
    Object.defineProperty($scope.novaDados, "alocarNumaVar", {
        value: function (elementos) {
            for (elemento of elementos)
                $scope.componenteAtual[elemento.nVar] = $scope.novaDados[elemento.nDado]
        }
    });
    Object.defineProperty($scope.novaDados, "alocarNumaVarAsync", {
        value: async function (elementos) {
            try {
                for (elemento of elementos)
                    $scope.componenteAtual[elemento.nVar] = await $scope.novaDados[elemento.nDado]
            } catch (error) {
                throw new Error("Error na alocarNumaVArAsync");
            }
        }
    });
    $scope.load_place = function (rota_go, pagina_go, id_1_go) {
        if (rota_go == scop.stateVar.router.stateProvider.$get().current.name)
            return;
        if (typeof $scope.medidorCam === "object") {
            $scope.medidorCam.stop();
            $scope.medidorCam = ""
        }
        $scope.executandoRota = true;
        $scope.scrollValue = true;
        $scope.txtAcao = 1;
        $scope.items = [];
        $scope.novaDados.limpezaDados();
        $scope.novaDados.cleanEndStartCount();
        $scope.variaveisTransitorias = {};
        $scope.paramHeaders = {};
        $scope.paramHeaders.str_string = "";
        $scope.emQualTela = 0;
        $scope.emQualSubTela = 0;
        $scope.telas = {
            "principal": [],
            "subTelas": []
        };
        $scope.usarSubTela = false;
        $scope.scroll_start_count = [];
        $scope.scroll_end_count = [];
        $scope.direcao_panel = [];
        $scope.id_pessoa = (() => {
            return
        }
        )();
        $scope.id_unidade = (() => {
            return
        }
        )();
        $scope.posicao_ano = (() => {
            return
        }
        )();
        $scope.posicao_mes = (() => {
            return
        }
        )();
        $scope.troca_mes = (() => {
            return
        }
        )();
        $scope.advindoClick = (() => {
            return
        }
        )();
        $scope.hideLoaderMain = false;
        try {
            let state_go = String(rota_go);
            let provider_go = String(pagina_go);
            let db1_go = Number(id_1_go);
            $(".modal-backdrop.fade").remove();
            $transitions.onBefore({}, function (transition) {
                return (new Promise((resolve, reject) => {
                    $scope.componenteAtual = [];
                    $scope.componentePronto[transition.from().name] = false;
                    $scope.matadoresDeScroll[transition.from().name] = false;
                    $timeout(() => {
                        $scope.$apply()
                    }
                    );
                    $timeout(() => {
                        scop.root.$broadcast("reestabelecerScroll");
                        resolve(true)
                    }
                        , 100)
                }
                )).then((resultado) => { }
                )
            }, {
                invokeLimit: 1
            });
            $transitions.onSuccess({}, function (transition) {
                if (transition.to().name == $scope.stateVar.router.stateProvider.$get().current.name)
                    $timeout(function () {
                        $scope.matadoresDeScroll[transition.from().name] = true
                    }, 1500)
            }, {
                invokeLimit: 1
            });
            $state.go(state_go, {
                provider: provider_go,
                db1: db1_go
            })
        } catch (error) {
            $scope.hideLoaderMain = true;
            console.log(error, "error na load_place")
        }
    }
        ;
    $scope.load_sidebar = function (item) {
        if (typeof $scope.medidorCam === "object") {
            $scope.medidorCam.stop();
            $scope.medidorCam = ""
        }
        $scope.componenteAtual = null;
        $scope.infinite_scroll_kill = false;
        $scope.executandoRota = true;
        $scope.scrollValue = true;
        $scope.txtAcao = 1;
        $scope.items = [];
        $scope.paramHeaders = {};
        $scope.paramHeaders.str_string = "";
        $scope.qualDados = "DADOS";
        $scope.novaDados.limpezaDados();
        $scope.novaDados.cleanEndStartCount();
        $scope.variaveisTransitorias = {};
        $scope.emQualTela = 0;
        $scope.telas = {
            "principal": [],
            "subTelas": []
        };
        $scope.usarSubTela = false;
        $scope.scroll_start_count = [];
        $scope.scroll_end_count = [];
        $scope.direcao_panel = [];
        $scope.id_pessoa = (() => {
            return
        }
        )();
        $scope.advindoClick = (() => {
            return
        }
        )();
        $scope.id_unidade = (() => {
            return
        }
        )();
        $scope.posicao_ano = (() => {
            return
        }
        )();
        $scope.posicao_mes = (() => {
            return
        }
        )();
        $scope.troca_mes = (() => {
            return
        }
        )();
        if ($scope.deletaVarPosUso) {
            delete $scope.card_push_id_select;
            delete $scope.id_comunicado_redirecionado;
            $scope.items_push = "";
            $scope.deletaVarPosUso = false
        }
        let rotaAntes = $scope.stateVar.router.stateProvider.$get().current.name;
        if (item.TAA_ROTA != scop.stateVar.router.stateProvider.$get().current.name) {
            $scope.hideLoaderMain = false;
            try {
                let state_go = String(item.TAA_ROTA);
                let provider_go = String(item.TAA_PAGINA);
                let filter_go = false || item.FILTER;
                let db1_go = item.TAA_ID_1;
                let titulo = item.TAA_TITULO;
                $(".modal-backdrop.fade").remove();
                $transitions.onBefore({}, function (transition) {
                    return (new Promise((resolve, reject) => {
                        $scope.componenteAtual = [];
                        $scope.componentePronto[transition.from().name] = false;
                        $scope.matadoresDeScroll[transition.from().name] = false;
                        angular.element(() => {
                            $scope.$apply()
                        }
                        );
                        $timeout(() => {
                            $scope.$apply()
                        }
                        );
                        $timeout(() => {
                            scop.root.$broadcast("reestabelecerScroll");
                            resolve(true)
                        }
                            , 500)
                    }
                    )).then((resultado) => { }
                    ).catch((error) => {
                        console.log("error antes do sucesso da troca de rota", error)
                    }
                    )
                }, {
                    invokeLimit: 1
                });
                $transitions.onSuccess({}, function (transition) {
                    if (transition.to().name == $scope.stateVar.router.stateProvider.$get().current.name)
                        $timeout(function () {
                            $scope.matadoresDeScroll[transition.from().name] = true;
                            document.title = titulo + " - BRCondomínio";
                            gtag("event", "screen_view", {
                                "app_name": "",
                                "screen_name": ""
                            })
                        }, 1500)
                }, {
                    invokeLimit: 1
                });
                $state.go(state_go, {
                    provider: provider_go,
                    db1: db1_go,
                    filter: filter_go
                })
            } catch (error) {
                $scope.hideLoaderMain = true;
                console.log("error na load_sidabar ", error)
            }
        }
    }
        ;
    $scope.$on("$viewContentLoaded", function (event) {
        $scope.hideLoaderMain = true
    });
    $scope.$on("$stateChangeStart", function (event, toState, toParams, fromState, fromParams, options) {
        $scope.hideLoaderMain = false
    });
    $scope.$on("$stateNotFound", function (event, unfoundState, fromState, fromParams) {
        alert("Opa um erro inesperado de rota ocorreu.\n\nCaso este erro persista, por favor informar ao suporte.");
        console.log(unfoundState.to);
        console.log(unfoundState.toParams);
        console.log(unfoundState.options)
    });
    $scope.$on("$stateChangeError", function (event, toState, toParams, fromState, fromParams, error) {
        alert("Opa um erro inesperado de rota ocorreu.\n\nCaso este erro persista, por favor informar ao suporte.");
        console.log(error)
    });
    $scope.trocaUnidade = function () {
        $scope.hideLoaderMain = false;
        if ($scope.deletaVarPosUso) {
            delete $scope.card_push_id_select;
            delete $scope.id_comunicado_redirecionado;
            $scope.items_push = "";
            $scope.deletaVarPosUso = false
        }
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbTrocaUnidade,
            method: "POST",
            data: {
                change_upe_id: 1
            },
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            $scope.dados = response.data;
            if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            else {
                $scope.hideLoaderMain = true;
                $("#UnidadesModal").modal({
                    backdrop: "static",
                    keyboard: false
                })
            }
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true
            }
        }).catch(function (responseError) {
            $scope.errRetInt(responseError)
        }),
            function (response) { }
    }
        ;
    $scope.filterFotosRegex = function (lista) {
        function olhaTxtBrowse(name) {
            for (arq of $scope.componenteAtual.txtBrowse)
                if (arq.name === name)
                    return false;
            return true
        }
        let parametros = [".jpg", ".png", ".jpeg"];
        if ($scope.entrada_componente_arq_diretorio)
            return lista.filter((elem) => elem.name.toLowerCase().match($scope.regex_ambiente) && olhaTxtBrowse(elem.name));
        if (!$scope.entrada_componente_arq_diretorio)
            return lista.filter((elem) => elem.name.toLowerCase().match($scope.regex_ambiente))
    }
        ;
    $scope.filterFotosEscolhida = function (lista, parametro) {
        return lista.filter((elem) => elem.compartilhadoRec === parametro)
    }
        ;
    $scope.fechamento_modal_diretorio_transferencia = function () {
        if ($scope.importacao_arq_diretorio)
            for (i in $scope.update_to_file) {
                if (document.getElementById("file_arq_diretorio_" + i) !== null) {
                    angular.element(document.getElementById("file_importacao_arq_diretorio_" + i)).css({
                        "transform": "",
                        "color": "#616a78"
                    });
                    angular.element(document.getElementById("file_importacao_arq_diretorio_" + i).children).css({
                        "color": "#616a78"
                    });
                    angular.element(document.getElementById("file_arq_diretorio_" + i)).css({
                        "transform": "",
                        "color": "#616a78"
                    });
                    angular.element(document.getElementById("file_arq_diretorio_" + i).children).css({
                        "color": "#616a78"
                    })
                }
            }
        else
            for (i in $scope.update_to_file) {
                angular.element(document.getElementById("file_" + i)).css({
                    "transform": "",
                    "color": "#616a78"
                });
                angular.element(document.getElementById("file_" + i).children).css({
                    "color": "#616a78"
                })
            }
        $("#modal_diretorio_arquivos").off("shown.bs.modal");
        $("#modal_diretorio_arquivos").off("hidden.bs.modal");
        $scope.importacao_arq_diretorio = false;
        $scope.$apply()
    }
        ;
    $scope.acaoParaTransArq = function (rota) {
        let jsonLugares = $scope.lugares_redirecionar_diretorio_arq;
        let lugar = jsonLugares.findIndex((elem) => elem.local === rota);
        $scope.panel = 1;
        for (i in $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true))
            if ($scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true)[i].compartilhadoRec)
                $scope.update_to_file[i] = $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true)[i].name;
        $scope.componenteAtual.entradaPeloMenu = false;
        jsonLugares[lugar].execute()
    }
        ;
    $scope.abertura_modal_diretorio_transferencia = function () {
        if ($scope.update_to_file == undefined)
            $scope.update_to_file = [];
        let rota = $scope.stateVar.router.stateProvider.$get().current.name;
        let rotas = ["psq_ocorrencia_resposta", "psq_ocorrencias", "psq_correspondencia_admin", "psq_consumo_leitura", "psq_documentos_administracao", "psq_comunicados"];
        $scope.componenteAtual.arq_foi_compartilhado = true;
        $("#modal_diretorio_arquivos").on("shown.bs.modal", function () {
            $scope.update_to_file = [];
            if ($scope.importacao_arq_diretorio == true)
                for (i in $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true))
                    if ($scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true)[i].compartilhadoRec) {
                        $scope.update_to_file[i] = $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, true)[i].name;
                        angular.element(document.getElementById("file_importacao_arq_diretorio_" + i)).css({
                            "transform": "scale(1.15)",
                            "color": "#48b0f7"
                        });
                        angular.element(document.getElementById("file_importacao_arq_diretorio_" + i).children).css({
                            "color": "#48b0f7"
                        })
                    }
            $scope.entrada_componente_arq_diretorio = false;
            $scope.$apply()
        });
        $("#modal_diretorio_arquivos").on("hidden.bs.modal", function () {
            $scope.fechamento_modal_diretorio_transferencia()
        });
        angular.element("#modal_diretorio_arquivos").modal("show")
    }
        ;
    $scope.show_modal_fotos_correspondencia_detalhamento = function () {
        if ($scope.arq_foi_compartilhado == true) {
            $scope.componenteAtual.compile_popover_modal_foto();
            $scope.resetFotos();
            $scope.paramHeaders.txtBrowse = [];
            $scope.paramHeaders.var_foto_modal = $scope.dados.FOTO;
            document.getElementById("modal-inserir-foto").style.display = "block"
        }
    }
        ;
    $scope.trocaSenha = function () {
        $timeout(function () {
            $("#TrocaSenhaModal").modal({
                backdrop: "static",
                keyboard: false
            })
        }, 500)
    }
        ;
    $scope.trocarUnidadePush = function (unidade) {
        $scope.hideLoader = false;
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbTrocaUnidade,
            method: "POST",
            data: {
                trocaAutoUnd: unidade
            },
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            $scope.dados = response.data;
            if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            if ($scope.dados.CONTROLE.STATUS === 1 && $scope.dados.CONTROLE.REDIRECIONA === 0) {
                $scope.hideLoader = true;
                $scope.componente_modalCorrespondencia.btn_redirecionar = true;
                $("html,body").css("overflow", "hidden")
            }
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true;
                $scope.hideLoaderMain = true
            }
        }).catch(function (response) {
            $scope.errRetInt(response);
            $scope.hideLoaderMain = true
        }),
            function (response) {
                $scope.hideLoaderMain = true
            }
            ;
        $scope.remove_style_persistente_sidebar();
        $scope.pulse = true
    }
        ;
    $scope.setUnidade = function (crypto) {
        $scope.hideLoader = false;
        $("#UnidadesModal").modal("hide");
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + crypto,
            method: "GET",
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            $scope.novaDados.limpezaDados();
            $scope.novaDados.cleanEndStartCount();
            $scope.variaveisTransitorias = {};
            $scope.scroll_start_count = [];
            $scope.scroll_end_count = [];
            $scope.direcao_panel = [];
            $scope.id_pessoa = (() => {
                return
            }
            )();
            $scope.id_unidade = (() => {
                return
            }
            )();
            $scope.posicao_ano = (() => {
                return
            }
            )();
            $scope.posicao_mes = (() => {
                return
            }
            )();
            $scope.troca_mes = (() => {
                return
            }
            )();
            if ($scope.deletaVarPosUso) {
                delete $scope.card_push_id_select;
                delete $scope.id_comunicado_redirecionado;
                $scope.items_push = "";
                $scope.deletaVarPosUso = false
            }
            $scope.dados = response.data;
            if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            if ($scope.dados.CONTROLE.STATUS === 1 && $scope.dados.CONTROLE.REDIRECIONA === 1) {
                $scope.entrada_componente_arq_diretorio = false;
                $scope.importacao_arq_diretorio = false;
                $scope.arq_foi_compartilhado = false;
                $scope.alertShow = false;
                $scope.alertShowAll = false;
                $scope.getCrypto(0, false);
                $scope.goHome()
            }
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true;
                $scope.hideLoaderMain = true
            }
        }).catch(function (response) {
            $scope.errRetInt(response);
            $scope.hideLoaderMain = true
        }),
            function (response) {
                $scope.hideLoaderMain = true
            }
            ;
        $scope.remove_style_persistente_sidebar();
        $scope.pulse = true
    }
        ;
    $scope.setTrocaUnidadeMSG = function (crypto, itemsPush) {
        $scope.componente_modalCorrespondencia.btn_redirecionar = false;
        $scope.componente_modalCorrespondencia.correspondenciaModal(false);
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + crypto,
            method: "POST",
            data: {
                area_push: itemsPush.area,
                area_id_push: itemsPush.area_id,
                area_local_push: itemsPush.area_local,
                message_id_push: itemsPush.message_id
            },
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            $scope.dados = response.data;
            let obj = {};
            obj.area = response.data.AREA_PUSH;
            obj.area_id = response.data.AREA_ID_PUSH;
            obj.area_local = response.data.AREA_LOCAL_PUSH;
            obj.message_id = response.data.MESSAGE_ID_PUSH;
            if ($scope.dados.CONTROLE.STATUS === 1 && $scope.dados.CONTROLE.REDIRECIONA === 1) {
                $scope.entrada_componente_arq_diretorio = false;
                $scope.importacao_arq_diretorio = false;
                $scope.arq_foi_compartilhado = false;
                $scope.alertShow = false;
                $scope.alertShowAll = false;
                $scope.getCrypto(0, false, obj)
            }
            if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                $scope.dados.CONTROLE.STATUS = 1;
                $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                $scope.promptReload = false;
                $scope.alertShowAll = false;
                $scope.modalAlertShow = true;
                $scope.hideLoaderMain = true
            }
        }).catch(function (response) {
            $scope.errRetInt(response);
            $scope.hideLoaderMain = true
        }),
            function (response) {
                $scope.hideLoaderMain = true
            }
            ;
        $scope.remove_style_persistente_sidebar();
        $scope.pulse = true
    }
        ;
    $scope.add_style_persistente_sidebar = function (a, b) {
        $scope.remove_style_persistente_sidebar();
        $("#dot_" + a + "_" + b).addClass("color_circle_persistente");
        $("#dot_" + a + "_" + b).siblings(".title").addClass("color_disabled_sidebar");
        $("#menu_link_" + a + "_" + b).addClass("not-active")
    }
        ;
    $scope.remove_style_persistente_sidebar = function () {
        for (i = 0; i < document.querySelectorAll(".dot").length; i++) {
            document.querySelectorAll(".dot")[i].classList.remove("color_circle_persistente");
            document.querySelectorAll(".dot")[i].nextSibling.nextSibling.classList.remove("color_disabled_sidebar");
            document.querySelectorAll(".dot")[i].parentElement.classList.remove("not-active")
        }
    }
        ;
    $scope.panelOpen = function (i, o, m, scrolllTo) {
        $(".modal-backdrop.fade").remove();
        $scope.idxFilter = i;
        $scope.hide = true;
        $scope.hideFilter = m;
        $scope.insert_box = o;
        $scope.disable = false;
        $scope.fimRegistros = true;
        $scope.fimRegistros_detalhe = true;
        $scope.scrolllTo = scrolllTo;
        $scope.detalheShow = false;
        if ($scope.scrolllTo && $scope.scrolllTo != "undefined")
            $timeout(function () {
                $("html,body").animate({
                    scrollTop: $("#d_" + $scope.scrolllTo).offset().top - 80
                }, 1500)
            }, 500);
        if (i === false || i === null) {
            $scope.infinite_scroll_kill = false;
            $scope.fimRegistros = true
        } else {
            $scope.infinite_scroll_kill = true;
            $scope.fimRegistros = false
        }
        $scope.view_box === true || i === false ? $scope.view_box = false : $scope.view_box = true;
        setTimeout("$('[data-toggle=\"tooltip\"]').tooltip();", 1E3);
        m === true ? setTimeout('$("#contatoModal").modal();', 1E3) : null
    }
        ;
    $scope.paramHeaders.forcaTrocaCounter = 0;
    $scope.movePanel = function (n, direcao, scrolllTo, change, change_scroll) {
        $scope.panel = n;
        $scope.scrolllTo = scrolllTo;
        $scope.direcao = direcao;
        if ($scope.scrolllTo && $scope.scrolllTo != "undefined")
            $timeout(function () {
                $("html,body").animate({
                    scrollTop: $("#d_" + $scope.scrolllTo).offset().top - 140
                }, 1500)
            }, 500);
        else
            $window.scrollTo(0, 0);
        if (change_scroll == 0) {
            $scope.infinite_scroll_kill = true;
            $scope.fimRegistros = false
        } else
            $scope.infinite_scroll_kill = false;
        if (change == 0)
            $scope.paramHeaders = $scope.paramHeaders;
        else
            $scope.paramHeaders = {};
        if (n === 0)
            $window.scrollTo(0, 0);
        else if ($scope.direcao == 0)
            $scope.count = 1;
        else {
            $scope.formData = {};
            if ($scope.dados.LISTAQUANTIDADECONVIDADO)
                $scope.dados.LISTAQUANTIDADECONVIDADO[0] = "";
            $scope.count = 1
        }
    }
        ;
    $scope.setPrePesquisa = function () {
        $scope.paramHeaders.PESQUISA_CONSUMO = "";
        $scope.cleanDados("PESQUISA");
        $scope.formData.str_string = $scope.paramHeaders.PESQUISA_CONSUMO;
        $scope.formData.txtAcao = 1;
        $scope.formData.ChkUnidades;
        $scope.formData.ID_MRF = $scope.paramHeaders.tipo_consumo.REF;
        $scope.formAjax()
    }
        ;
    $scope.remove_cor_selecionada = function () {
        $(".btn_cor").removeClass("cor_atual_focusOff");
        $("#troca_cor").addClass("btn_borda_validacao_vermelho")
    }
        ;
    $scope.ChangeFilter = function (url_) {
        $scope.filter_box = false;
        $scope.start_count = null;
        $scope.items = "";
        $scope.items = [];
        items = "";
        url_ === null ? ($scope.Filter = true,
            filterComp = true,
            $scope.execute(1, 10)) : ($scope.Filter = false,
                filterComp = false,
                dbCrypto = url_,
                $scope.execute(1, 10))
    }
        ;
    $scope.scrollValue = true;
    $scope.callStateGoPush = function (items_push) {
        if (items_push.area_local == $scope.localidade) {
            if ($scope.objModalPush[items_push.area].staff_ou_condomino == $scope.staff_ou_condomino) {
                $scope.componente_modalCorrespondencia.btn_redirecionar = false;
                $scope.componente_modalCorrespondencia.correspondenciaModal(false);
                if ($scope.stateVar.router.stateProvider.$get().current.name != $scope.elemSidebar[items_push.area].TAA_ROTA) {
                    $scope.load_sidebar($scope.elemSidebar[items_push.area]);
                    $scope.entradaPeloMenu = "";
                    $scope.entradaPeloMenu = false;
                    $scope.items_push = items_push;
                    $scope.card_push_id_select = items_push.area_id;
                    var paramOnde = "";
                    $scope.dados.DADOS = undefined;
                    if ($scope.elemSidebar[items_push.area].TAA_ROTA == "psq_ocorrencias")
                        var paramOnde = 7;
                    else if ($scope.elemSidebar[items_push.area].TAA_ROTA == "psq_pagamentos") {
                        $scope.qualComponente = "pagamento";
                        var paramOnde = 8
                    } else if ($scope.elemSidebar[items_push.area].TAA_ROTA == "psq_comunicados_cond") {
                        var paramOnde = 9;
                        $scope.id_comunicado_redirecionado = items_push.area_id
                    }
                    $scope.paramSend(items_push.area_id, null, paramOnde)
                } else if ($scope.stateVar.router.stateProvider.$get().current.name == $scope.elemSidebar[items_push.area].TAA_ROTA) {
                    var paramOnde = "";
                    $scope.items_push = "";
                    $scope.items_push = items_push;
                    $scope.items = [];
                    $scope.start_count = 1;
                    $scope.end_count = 5;
                    $scope.entradaPeloMenu = false;
                    if ($scope.elemSidebar[items_push.area].TAA_ROTA == "psq_ocorrencias") {
                        $scope.panel = 1;
                        $scope.card_push_id_select = items_push.area_id;
                        $scope.paramSend(items_push.area_id, null, 7);
                        $scope.executeNew("configOcorrencias")
                    } else if ($scope.elemSidebar[items_push.area].TAA_ROTA == "psq_pagamentos") {
                        $scope.panelOpen(false, false, true, null);
                        $scope.componenteAtual.chkLembrar = 30;
                        $scope.componenteAtual.filterLimitWithOutPayCall = 60;
                        $scope.filterLimitWithOutPay = "60";
                        $scope.filterLimit = "30";
                        $scope.card_push_id_select = items_push.area_id;
                        $scope.paramSend(items_push.area_id, null, 8);
                        $scope.executeNew("configPagamentoADM")
                    }
                } else {
                    $scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo.");
                    $scope.goHome()
                }
            }
        } else {
            $scope.trocarUnidadePush(items_push.area_local);
            $scope.dados_push = items_push
        }
    }
        ;
    $scope.scrollChange = function (valor) {
        try {
            $timeout(function () {
                var items = "";
                $scope.infinite_scroll_kill = true;
                $scope.formData.txtAcao = "";
                if ($scope.formData !== undefined)
                    $scope.formData.txtAcao = "";
                $scope.txtAcao = $scope.paramHeaders.txtAcao;
                $scope.txtId = $scope.paramHeaders.txtId;
                $scope.subTxtAcao = $scope.paramHeaders.subTxtAcao;
                $scope.id_pessoa = $scope.paramHeaders.id_pessoa;
                $scope.id_unidade = $scope.paramHeaders.id_unidade;
                $scope.posicao = $scope.paramHeaders.posicao;
                $scope.excecao = $scope.paramHeaders.arq_foi_compartilhado;
                $scope.posicao_ano = $scope.paramHeaders.posicao_ano;
                $scope.posicao_mes = $scope.paramHeaders.posicao_mes;
                $scope.scrollValue = valor;
                $scope.start_count = "";
                $scope.end_count = "";
                $scope.items = [];
                $scope.execute(1, 10, $scope.scrollValue)
            }, 700)
        } catch (error) {
            $window.alert(error)
        }
    }
        ;
    $scope.renderizar = function () {
        setTimeout(function () {
            $scope.paramHeaders.renderizar = 0
        }, 1);
        $scope.paramHeaders.renderizar = 1
    }
        ;
    $scope.info_card = {};
    $scope.execute = function (start_count, end_count, killValue) {
        if (dbCrypto !== null) {
            $scope.url_execute = dbCrypto;
            $scope.esperaHTML = false;
            $scope.infinite_scroll_kill = true;
            $scope.busy = true;
            $scope.hide = true;
            $scope.Filter = filterComp;
            $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
            $scope.formData = {};
            $scope.count = 1;
            $scope.killValue = true;
            if ($scope.start_count.toString().length > 0 && $scope.end_count.toString().length > 0) {
                $scope.start_count = $scope.start_count;
                $scope.end_count = $scope.end_count
            } else {
                $scope.start_count = start_count;
                $scope.end_count = end_count
            }
            try {
                $http({
                    url: RemoteURL + "inicio.cfm?instance=" + $scope.url_execute,
                    method: "POST",
                    data: {
                        txtStartCount: $scope.start_count,
                        txtEndCount: $scope.end_count,
                        filter: filterComp,
                        filterLimit: $scope.filterLimit,
                        excecao: $scope.excecao,
                        filterLimitWithOutPay: $scope.filterLimitWithOutPay,
                        txtAcao: $scope.txtAcao,
                        subTxtAcao: $scope.subTxtAcao,
                        id_pessoa: $scope.id_pessoa,
                        id_unidade: $scope.id_unidade,
                        posicao_ano: $scope.posicao_ano,
                        posicao_mes: $scope.posicao_mes,
                        troca_mes: $scope.troca_mes,
                        card_push_id_select: $scope.card_push_id_select
                    },
                    crossDomain: true,
                    xhrFields: {
                        withCredentials: true
                    }
                }).then(function (response) {
                    try {
                        items = response.data.DADOS;
                        for (var elemento in response.data)
                            $scope.dados[elemento] = response.data[elemento];
                        for (var x = 0; x < items.length; x++) {
                            $scope.items.push(items[x]);
                            setTimeout(function () {
                                $('[data-toggle="tooltip"]').tooltip();
                                $("body").removeClass("sidebar-open");
                                $(".backdrop-sidebar").remove()
                            }, 300)
                        }
                        $scope.esperaHTML = $scope.items.length == 0 ? true : false
                    } catch (error) {
                        $scope.formErrorJs(error);
                        $scope.errRet(true)
                    }
                    $scope.busy = false;
                    $scope.loaded = true;
                    $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                    $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                    if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                        dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                    if ($scope.dados.DADOS.length === 0 || Object.keys($scope.dados.DADOS).length === 0) {
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = true
                    } else {
                        $scope.esperaHTML = false;
                        $scope.fimRegistros = false;
                        $scope.infinite_scroll_kill = false
                    }
                    if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                        $scope.formData.txtSenha = null;
                    else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                        if (killValue != undefined && killValue == true) {
                            $scope.killValue = true;
                            $scope.infinite_scroll_kill = true;
                            $scope.fimRegistros = false
                        } else if (killValue != undefined && killValue == false)
                            $scope.killValue = false;
                        else
                            $scope.infinite_scroll_kill = false;
                    else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === false)
                        if (killValue != undefined && killValue == true) {
                            $scope.killValue = true;
                            $scope.infinite_scroll_kill = true;
                            $scope.fimRegistros = false
                        } else if (killValue != undefined && killValue == false)
                            $scope.killValue = false;
                        else
                            $scope.infinite_scroll_kill = false;
                    $timeout(function () {
                        $scope.filter_box = true
                    }, 1E3);
                    if ($scope.entradaPeloMenu != undefined && $scope.entradaPeloMenu == false)
                        $scope.redirectsTo($scope.ID_CARD, $scope.INDEX_CARD, $scope.ONDE_CARD);
                    if (!!$scope.componenteAtual && $scope.componenteAtual.entradaPeloMenu != undefined && $scope.componenteAtual.entradaPeloMenu == false) {
                        $scope.componenteAtual.entradaPeloMenu = true;
                        $scope.componenteAtual.redirectsTo($scope.itemsPush)
                    }
                    if ($scope.dados.CONTROLE.FULLCALENDAR != undefined && $scope.dados.CONTROLE.FULLCALENDAR == "1")
                        $scope.settingCalendar();
                    if ($scope.card_push_id_select !== undefined)
                        $scope.deletaVarPosUso = true;
                    if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $window.scrollTo(0, 0);
                        $scope.dados.CONTROLE.STATUS = 1;
                        $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        $scope.promptReload = false;
                        $scope.alertShowAll = false;
                        $scope.modalAlertShow = true
                    }
                }
                    .bind(this)).catch(function (responseError) {
                        $scope.busy = false;
                        $scope.errRetInt(responseError);
                        console.log(responseError, "responseError")
                    }),
                    function (response) {
                        $scope.busy = false;
                        $scope.formErrorJs({
                            stack: "Error na função execute",
                            message: "Error na função execute"
                        });
                        $scope.errRet(true)
                    }
            } catch (error) {
                $scope.busy = false;
                $scope.formErrorJs(error);
                $scope.errRet(true)
            }
        }
    }
        ;
    $scope.configOcorrenciaSindResposta = function () {
        return {
            alocarDados: function (response) {
                try {
                    scop.busy = true;
                    $scope.dados = response.data;
                    let items = response.data.DADOS;
                    let base = null;
                    let pos = null;
                    angular.forEach(response.data.DADOS, function (valor, key) {
                        pos = $scope.items.findIndex((x) => x.data == valor["MES"] + "/" + valor["ANO"]);
                        if (pos == -1)
                            $scope.items.push({
                                data: valor.MES + "/" + valor.ANO,
                                dados: []
                            });
                        pos = $scope.items.findIndex((x) => x.data == valor["MES"] + "/" + valor["ANO"]);
                        $scope.items[pos].dados.push(valor)
                    });
                    scop.esperaHTML = scop.items.length == 0 ? true : false
                } catch (error) {
                    console.error(error)
                }
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                scop.count = 1;
                var start_count = $scope["configOcorrenciaSindResposta"]()["start_count"];
                var end_count = $scope["configOcorrenciaSindResposta"]()["end_count"];
                if (scop.start_count) {
                    scop.start_count = scop.start_count;
                    scop.end_count = scop.end_count
                } else {
                    scop.start_count = start_count;
                    scop.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                id_pessoa: $scope.id_pessoa,
                card_push_id_select: $scope.card_push_id_select,
                id_ocorrencia_adm_respondeu: $scope.id_ocorrencia_adm_respondeu,
                preferencia_semResposta_comResposta: $scope.preferencia_semResposta_comResposta,
                id_ocorrencia_unidade: $scope.id_ocorrencia_unidade,
                posicao_ano: $scope.posicao_ano,
                posicao_mes: $scope.posicao_mes,
                textoPesquisa: $scope.componenteAtual.textoPesquisa,
                txtDtPesquisa: $scope.componenteAtual.txtDtPesquisa,
                get chkAtivo() {
                    return $scope.componenteAtual.chkAtivo
                }
            },
            killValue: false,
            firstLoad: true,
            callbackHttp: function (resposta) {
                $scope.componenteAtual.atualizaPosicaoAno();
                $scope.componenteAtual.atualizaPosicaoMes();
                let killValue = $scope["configOcorrenciaSindResposta"]()["killValue"];
                $timeout(() => {
                    $scope.busy = false
                }
                );
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.entradaPeloMenu != undefined && $scope.entradaPeloMenu == false)
                    $scope.componenteAtual.passouPelaRedirects = true;
                if ($scope.componenteAtual.entradaPeloMenu != undefined && $scope.componenteAtual.entradaPeloMenu == false) {
                    $scope.componenteAtual.passouPelaRedirects = true;
                    $scope.componenteAtual.redirectsTo()
                }
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1)
                    if (killValue) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $scope.componenteAtual.alocarVerMais();
                $scope.componenteAtual.settingCam();
                setTimeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configOcorrenciaResposta = function () {
        return {
            alocarDados: function (response) {
                scop.busy = true;
                scop.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    scop.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                scop.esperaHTML = scop.items.length == 0 ? true : false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                scop.count = 1;
                var start_count = $scope["configOcorrenciaResposta"]()["start_count"];
                var end_count = $scope["configOcorrenciaResposta"]()["end_count"];
                if (scop.start_count) {
                    scop.start_count = scop.start_count;
                    scop.end_count = scop.end_count
                } else {
                    scop.start_count = start_count;
                    scop.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                id_pessoa: $scope.id_pessoa,
                card_push_id_select: $scope.card_push_id_select,
                id_ocorrencia_adm_respondeu: $scope.id_ocorrencia_adm_respondeu,
                preferencia_semResposta_comResposta: $scope.preferencia_semResposta_comResposta,
                id_ocorrencia_unidade: $scope.id_ocorrencia_unidade,
                posicao_ano: $scope.posicao_ano,
                posicao_mes: $scope.posicao_mes
            },
            killValue: false,
            firstLoad: true,
            callbackHttp: function (resposta) {
                $scope.componenteAtual.atualizaPosicaoAno();
                $scope.componenteAtual.atualizaPosicaoMes();
                let killValue = $scope["configOcorrenciaResposta"]()["killValue"];
                $timeout(() => {
                    $scope.busy = false
                }
                );
                $scope.loaded = true;
                if ($scope.componenteAtual.telaPesquisa === 1 && $scope.txtAcao === 2)
                    killValue = true;
                if ($scope.txtAcao == 5) {
                    $scope.componenteAtual.pesquisaEfetuada = 1;
                    killValue = false
                }
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.entradaPeloMenu != undefined && $scope.entradaPeloMenu == false)
                    $scope.componenteAtual.passouPelaRedirects = true;
                if ($scope.componenteAtual.entradaPeloMenu != undefined && $scope.componenteAtual.entradaPeloMenu == false) {
                    $scope.componenteAtual.passouPelaRedirects = true;
                    $scope.componenteAtual.redirectsTo()
                }
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1)
                    if (killValue) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $scope.componenteAtual.alocarVerMais();
                $scope.componenteAtual.settingCam();
                setTimeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configOcorrencias = function () {
        return {
            alocarDados: function (response) {
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configOcorrencias"]()["start_count"];
                var end_count = $scope["configOcorrencias"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                id_pessoa: $scope.id_pessoa,
                id_ocorrencia_adm_respondeu: $scope.id_ocorrencia_adm_respondeu,
                id_unidade: $scope.id_unidade,
                card_push_id_select: $scope.card_push_id_select
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = $scope["configOcorrencias"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                var qtd = 1;
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configOcorrenciaSindico = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                console.log("o que tem na resposta", response.data);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configOcorrenciaSindico"]()["start_count"];
                var end_count = $scope["configOcorrenciaSindico"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao
            },
            killValue: true,
            callbackHttp: async function (response) {
                console.log("response", response);
                let killValue = $scope["configOcorrenciaSindico"]()["killValue"];
                if ($scope.killValue != undefined)
                    killValue = $scope.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.novaDados.ONDE === "psq_ocorrencia_resposta") {
                    console.log("@passou por aqui para fazer o redirecionamento??");
                    const idx = $scope.elemSidebar.findIndex((x) => x.TAA_ROTA === "psq_ocorrencia_resposta");
                    const item = $scope.elemSidebar[idx];
                    $scope.items = [];
                    $scope.fimRegistros = false;
                    delete $scope.str_string;
                    delete $scope.id_pessoa;
                    delete $scope.id_unidade;
                    $scope.formData.txtAcao = 1;
                    $scope.hideMenu();
                    $scope.cleanDados();
                    $scope.load_sidebar(item)
                }
                if (response.CONTROLE && response.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.abre_modal_acesso_avulso_morador = function () {
        $scope.acesso_avulso_morador = "";
        if ($scope.dados.CRYPTOQRCODE != undefined && $scope.dados.CRYPTOQRCODE.length > 0) {
            var myVar = "";
            $("#modalQRcodeAvulso").on("shown.bs.modal", function () {
                $scope.acesso_avulso_morador = $scope.dados.CRYPTOQRCODE;
                $scope.$apply();
                myVar = setTimeout(() => {
                    $("#modalQRcodeAvulso").modal("hide");
                    $scope.acesso_avulso_morador = "";
                    $scope.dados.CRYPTOQRCODE = ""
                }
                    , 27E4)
            });
            $("#modalQRcodeAvulso").on("hidden.bs.modal", function () {
                angular.element("#modalQRcodeAvulso").modal("hide");
                $scope.acesso_avulso_morador = "";
                $scope.dados.CRYPTOQRCODE = "";
                $("#modalQRcodeAvulso").off("shown.bs.modal");
                $("#modalQRcodeAvulso").off("hidden.bs.modal");
                clearTimeout(myVar)
            });
            angular.element("#modalQRcodeAvulso").modal("show")
        }
    }
        ;
    $scope.configDemandaADM = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                if ($scope.panel === 3 || $scope.panel === 5) {
                    $scope.fimRegistrosChat = $scope.fimRegistros;
                    $scope.fimRegistros = false
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                scop.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = scop["configDemandaADM"]()["start_count"];
                var end_count = scop["configDemandaADM"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                idDemanda: $scope.idDemanda,
                idTarefa: $scope.idTarefa,
                tipoDemanda: $scope.tipoDemanda,
                descricaoDemanda: $scope.descricaoDemanda,
                descricaoTarefa: $scope.descricaoTarefa,
                id_condominio: $scope.id_condominio,
                demanda: $scope.demanda,
                txtMsnChat: $scope.txtMsnChat,
                id_destinatario: $scope.id_destinatario,
                urgenteSwitch: $scope.urgenteSwitch,
                tipoTarefa: $scope.tipoTarefa
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configDemandaADM"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }, {
                    nDado: "COMBO_TAREFA",
                    nVar: "combo_tarefa"
                }, {
                    nDado: "COMBO_DEMANDA",
                    nVar: "combo_demanda"
                }, {
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.qualDados = "DADOS";
    $scope.configComunicadoCond = function () {
        return {
            alocarDados: function (response) {
                scop.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                scop.esperaHTML = scop.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configComunicadoCond"]()["start_count"];
                var end_count = scop["configComunicadoCond"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_comunicado: $scope.id_comunicado,
                id_condominio: $scope.variaveisTransitorias.id_condominio,
                id_comunicado_redirecionado: $scope.id_comunicado_redirecionado,
                card_push_id_select: $scope.card_push_id_select,
                data_posicao: $scope.data_posicao,
                inativadoSwitch: $scope.variaveisTransitorias.inativadoSwitch
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configComunicadoCond"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                $scope.atualizaNovaDataCalendario();
                const lista = [{
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }, {
                    nDado: "TIPOS_DENUNCIA_COMUNICADO",
                    nVar: "combo_denuncia"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                if ($scope.card_push_id_select !== undefined || $scope.id_comunicado_redirecionado)
                    $scope.deletaVarPosUso = true;
                $timeout(() => {
                    $scope.$apply()
                }
                );
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configComunicado = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configComunicado"]()["start_count"];
                var end_count = scop["configComunicado"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_comunicado: $scope.id_comunicado,
                id_condominio: $scope.variaveisTransitorias.id_condominio,
                id_comunicado_redirecionado: $scope.id_comunicado_redirecionado,
                data_posicao: $scope.data_posicao,
                inativadoSwitch: $scope.variaveisTransitorias.inativadoSwitch
            },
            killValue: false,
            callbackHttp: function (response) {
                try {
                    var killValue = scop["configComunicado"]()["killValue"];
                    scop.hideLoader = true;
                    scop.busy = false;
                    scop.loaded = true;
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                    if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                        dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                    if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                        scop.formData.txtSenha = null;
                    else if (scop.novaDados.CONTROLE.STATUS === 1)
                        if (killValue != undefined && killValue == true) {
                            scop.killValue = true;
                            scop.infinite_scroll_kill = true;
                            scop.fimRegistros = false
                        } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                            scop.killValue = false;
                            scop.infinite_scroll_kill = false
                        }
                    var dataNoServidor = response.data.DATASERVIDOR;
                    if (dataNoServidor !== undefined)
                        $scope.componenteAtual.dataInicio = dataNoServidor;
                    setTimeout(function () {
                        scop.filter_box = true
                    }, 1E3);
                    $scope.atualizaNovaDataCalendario();
                    const lista = [{
                        nDado: "COMBO_COMUNICADO",
                        nVar: "combo_comunicado"
                    }, {
                        nDado: "DIAS_UTEIS",
                        nVar: "diasUteis"
                    }, {
                        nDado: "CONDOMINIO_ESCOLHIDO",
                        nVar: "condominio_escolhido"
                    }, {
                        nDado: "QUALCONDOMINIO",
                        nVar: "qualCondominio"
                    }, {
                        nDado: "TIPOS_DENUNCIA_COMUNICADO",
                        nVar: "combo_denuncia"
                    }];
                    $scope.novaDados.alocarNumaVar(lista);
                    $timeout(() => {
                        $scope.$apply()
                    }
                    );
                    if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $window.scrollTo(0, 0);
                        scop.novaDados.CONTROLE.STATUS = 1;
                        scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        scop.promptReload = false;
                        scop.alertShowAll = false;
                        scop.modalAlertShow = true
                    }
                } catch (error) {
                    throw new Error("Error ao carregar o componente comunicado...");
                }
            }
        }
    }
        ;
    $scope.configAssinaturas = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configAssinaturas"]()["start_count"];
                var end_count = scop["configAssinaturas"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                assinadosSwitch: $scope.assinadosSwitch,
                advindoClick: $scope.advindoClick
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configAssinaturas"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                $scope.atualizaNovaDataCalendario();
                $scope.atualizaTiposDeConsumo();
                const lista = [{
                    nDado: "ASSINADOSSWITCH",
                    nVar: "assinadosSwitch"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                $timeout(() => {
                    $scope.$apply()
                }
                );
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configTelUteis = function () {
        return {
            alocarDados: function (response) {
                scop.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                scop.esperaHTML = scop.items.length == 0 ? true : false;
                scop.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configTelUteis"]()["start_count"];
                var end_count = scop["configTelUteis"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_telefone: $scope.id_telefone,
                inativadoSwitch: $scope.variaveisTransitorias.inativadoSwitch,
                id_condominio: $scope.variaveisTransitorias.id_condominio
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configTelUteis"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }, {
                    nDado: "COMBO_TIPO_TEL",
                    nVar: "comboTelefone"
                }, {
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }, {
                    nDado: "TELEFONE_ADM",
                    nVar: "telefoneAdm"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configAchadosPerdidos = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configAchadosPerdidos"]()["start_count"];
                var end_count = scop["configAchadosPerdidos"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_comunicado: $scope.id_comunicado,
                id_condominio: $scope.variaveisTransitorias.id_condominio,
                id_comunicado_redirecionado: $scope.id_comunicado_redirecionado,
                data_posicao: $scope.data_posicao,
                inativadoSwitch: $scope.variaveisTransitorias.inativadoSwitch
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configAchadosPerdidos"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                $scope.atualizaNovaDataCalendario();
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                $timeout(() => {
                    $scope.$apply()
                }
                );
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configClassificados = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                if ($scope.panel === 3) {
                    $scope.fimRegistrosChat = $scope.fimRegistros;
                    $scope.fimRegistros = false
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                scop.url_execute = dbCrypto;
                scop.infinite_scroll_kill = true;
                scop.busy = true;
                scop.hide = true;
                scop.Filter = filterComp;
                scop.Filter === true ? scop.infinite_scroll_kill = true : scop.infinite_scroll_kill = false;
                scop.formData = {};
                var start_count = scop["configClassificados"]()["start_count"];
                var end_count = scop["configClassificados"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_classificado: $scope.id_classificado,
                id_condominio: $scope.variaveisTransitorias.id_condominio,
                meusAnunciosSwitch: $scope.meusAnunciosSwitch,
                campoPesquisa: $scope.campoPesquisa
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = scop["configClassificados"]()["killValue"];
                scop.hideLoader = true;
                scop.busy = false;
                scop.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }, {
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }, {
                    nDado: "ANUNCIANTE_EMAIL",
                    nVar: "emailAnunciante"
                }, {
                    nDado: "ANUNCIANTE_FONE1",
                    nVar: "foneAnunciante1"
                }, {
                    nDado: "ANUNCIANTE_FONE2",
                    nVar: "foneAnunciante2"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                $timeout(() => {
                    $scope.$apply()
                }
                );
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configAcessoConsulta = function () {
        return {
            alocarDados: function (response) {
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = scop["configAcessoConsulta"]()["start_count"];
                var end_count = scop["configAcessoConsulta"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: scop.txtAcao,
                nome_pessoa_consulta: scop.nome_pessoa_consulta,
                rg_pessoa_consulta: scop.rg_pessoa_consulta,
                outra_placa_veiculo_consulta: scop.outra_placa_veiculo_consulta,
                placa_veiculo_consulta: scop.placa_veiculo_consulta,
                cor_veiculo_consulta: scop.cor_veiculo_consulta,
                outra_cor_veiculo_consulta: scop.outra_cor_veiculo_consulta,
                nome_empresa_consulta: scop.nome_empresa_consulta,
                dt_inicio_consulta: scop.dt_inicio_consulta,
                dt_fim_consulta: scop.dt_fim_consulta,
                unidade_consulta: scop.unidade_consulta,
                rdbGenero1: scop.rdbGenero1,
                rdbGenero2: scop.rdbGenero2,
                dataservico: scop.dataservico,
                formularioPessoaVeiculoData: scop.formularioPessoaVeiculoData,
                psq_pessoa_carro: scop.psq_pessoa_carro,
                porteiro: scop.porteiro_id,
                solicitante: scop.solicitante_id,
                nome_modelo_pessoa: scop.nome_modelo_pessoa,
                preferencia_entrada_saida: scop.preferencia_entrada_saida
            },
            killValue: true,
            callbackHttp: function (response) {
                var killValue = scop["configAcessoConsulta"]()["killValue"];
                scop.busy = false;
                scop.loaded = true;
                if (scop.txtAcao == 2) {
                    scop.componenteAtual.pesquisaEfetuada = 1;
                    killValue = false
                }
                if (scop.novaDados.ALERTA !== undefined) {
                    scop.alertShowAll = true;
                    scop.panel = scop.novaDados.ALERTA.PANEL;
                    if (scop.novaDados.ALERTA.MODAL !== 2)
                        angular.element("#modalResposta").modal("show");
                    scop.componenteAtual.dataInicio = scop.novaDados.DATASERVIDOR[0].DTATUAL;
                    return
                }
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if (scop.novaDados.CONTROLE.CRYPTOINS !== undefined && scop.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = scop.novaDados.CONTROLE.CRYPTOINS;
                if (scop.novaDados.CONTROLE.STATUS === 0 && scop.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = scop.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if (scop.novaDados.CONTROLE.STATUS === 0 && scop.required === false)
                    scop.formData.txtSenha = null;
                else if (scop.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                var dataNoServidor = response.data.DATASERVIDOR;
                if (dataNoServidor !== undefined)
                    $scope.componenteAtual.dataInicio = dataNoServidor[0].DTATUAL;
                setTimeout(function () {
                    scop.filter_box = true
                }, 1E3);
                if (scop.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    scop.novaDados.CONTROLE.STATUS = 1;
                    scop.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    scop.promptReload = false;
                    scop.alertShowAll = false;
                    scop.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configEditarCadastro = function () {
        return {
            alocarDados: function (response) {
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configEditarCadastro"]()["start_count"];
                var end_count = $scope["configEditarCadastro"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count
            },
            killValue: true,
            callbackHttp: function (response) {
                var killValue = $scope["configEditarCadastro"]()["killValue"];
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $scope.alocar_dados();
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.alocar_dados = async function (response) {
        return await (new Promise((resolve, reject) => {
            let resp = JSON.parse(response.currentTarget.response);
            $scope.dados = resp;
            dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
            if (typeof resp.DADOS !== "undefined")
                resolve(resp.DADOS);
            else
                resolve("")
        }
        )).then(async (res) => {
            const resultado = res;
            if (resultado !== "") {
                $scope.componenteAtual.nomeCompleto = resultado[0].NOME;
                if (moment(calendarConfig).format("DD/MM/YYYY") == "Invalid date")
                    $scope.componenteAtual.dataNascimento = "";
                else
                    $scope.componenteAtual.dataNascimento = moment(resultado[0].DT_NASC).format("DD/MM/YYYY");
                $scope.componenteAtual.cpfCnpj = resultado[0].CPF.replace(/\.|\-/g, "");
                $scope.componenteAtual.temCpf = true;
                if (!resultado[0].TEM_CPF)
                    $scope.componenteAtual.temCpf = false;
                $scope.componenteAtual.telefone1 = resultado[0].FONE1;
                $scope.componenteAtual.telefone2 = resultado[0].FONE2;
                $scope.componenteAtual.sexo = resultado[0].SEXO
            }
            $timeout(function () {
                $scope.busy = false;
                $scope.hideLoader = true
            })
        }
        ).catch((err) => {
            $scope.busy = false;
            $scope.hideLoader = true;
            throw "Error: " + err;
        }
        )
    }
        ;
    $scope.atualizar_dados_cadastrais_editar = function () {
        if ($scope.dados.DADOS_ATUALIZADOS != undefined) {
            $scope.formData.txtNome = $scope.dados.DADOS_ATUALIZADOS[0].NOME;
            $scope.formData.txtDtNasc = moment($scope.dados.DADOS_ATUALIZADOS[0].DT_NASC).format("DD/MM/YYYY");
            $scope.formData.txtTelefone1 = $scope.dados.DADOS_ATUALIZADOS[0].FONE1;
            $scope.formData.txtTelefone2 = $scope.dados.DADOS_ATUALIZADOS[0].FONE2;
            $scope.formData.cpfCnpj = $scope.dados.DADOS_ATUALIZADOS[0].CPF.replace(/\.|\-/g, "")
        }
    }
        ;
    $scope.acessoConsultaRetorno = function () {
        if (typeof $scope.dados.DATASERVIDOR !== "undefined")
            $scope.componenteAtual.dataInicio = $scope.dados.DATASERVIDOR[0].DTATUAL
    }
        ;
    $scope.resetItemsConsumoConsulta = function () {
        $scope.items = [];
        $scope.txtAcao = "";
        $scope.start_count = 1;
        $scope.end_count = 5;
        $scope.killValue = false;
        $scope.txtAcao = 2;
        $scope.posicao_ano = $scope.componenteAtual.posicao_ano;
        $scope.tipo_consumo = $scope.componenteAtual.tipo_consumo;
        $scope.unidade_id = $scope.componenteAtual.unidade_id;
        $scope.componenteAtual.jaDisparouCancelar = true;
        angular.element(".alerta_externo").removeClass("alerta_hidden");
        $scope.executeNew("configConsumoConsulta")
    }
        ;
    $scope.configConsumoConsulta = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configConsumoConsulta"]()["start_count"];
                var end_count = $scope["configConsumoConsulta"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                unidade_id: $scope.unidade_id,
                tipo_consumo: $scope.tipo_consumo,
                posicao_ano: $scope.posicao_ano,
                mesAno: $scope.mesAno
            },
            killValue: true,
            callbackHttp: async function (response) {
                $scope.atualizaPosicaoAno();
                if (typeof $scope.variaveisTransitorias.killValue == "undefined")
                    $scope.variaveisTransitorias.killValue = $scope["configConsumoConsulta"]()["killValue"];
                var killValue = $scope.variaveisTransitorias.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue) {
                        scop.killValue = true;
                        scop.infinite_scroll_kill = true;
                        scop.fimRegistros = false
                    } else {
                        scop.killValue = false;
                        scop.infinite_scroll_kill = false
                    }
                if ($scope.componenteAtual.jaDisparouCancelar)
                    $timeout(() => {
                        $scope.componenteAtual.jaDisparouCancelar = false
                    }
                        , 7E3);
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.atualizaPosicaoAno = async function () {
        return await (new Promise((resolve, reject) => {
            if (typeof $scope.dados.ANO_ATUAL !== "undefined")
                resolve($scope.dados.ANO_ATUAL);
            else
                resolve("")
        }
        )).then((resultado) => {
            $scope.componenteAtual.posicao_ano = resultado
        }
        ).catch((err) => {
            throw "Error: " + err;
        }
        )
    }
        ;
    $scope.atualizaPosicaoMes = async function () {
        $scope.componenteAtual.posicao_mes = await $scope.dados.MES_ATUAL
    }
        ;
    $scope.limpa_variaveis_desejadas = function () {
        $scope.paramHeaders.pesquisa_convidado = {};
        $scope.formData.id_visitante_existe = {}
    }
        ;
    $scope.testeScope = function () {
        console.log("$scope", $scope);
        console.log("componenteAtual", $scope.componenteAtual)
    }
        ;
    $scope.lista_convidados = function () {
        if ($scope.dados.PESQUISA != "") {
            if ($scope.paramHeaders.pesquisa_convidado == undefined)
                $scope.paramHeaders.pesquisa_convidado = {};
            let array_elem = Object.keys($scope.formData.txtNome);
            for (elem of array_elem)
                if (typeof $scope.paramHeaders.pesquisa_convidado[elem] == "undefined")
                    $scope.paramHeaders.pesquisa_convidado[elem] = $scope.dados.PESQUISA
        } else
            ;
    }
        ;
    $scope.emQualTela = 0;
    $scope.emQualSubTela = 0;
    $scope.telas = {
        "principal": [],
        "subTelas": []
    };
    $scope.usarSubTela = false;
    $scope.scroll_start_count = [];
    $scope.scroll_end_count = [];
    $scope.configUnidadeConsumo = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                if ($scope.telas.principal[$scope.emQualTela] === undefined)
                    $scope.telas.principal[$scope.emQualTela] = [];
                for (var x = 0; x < items.length; x++) {
                    if (!$scope.usarSubTela)
                        $scope.telas.principal[$scope.emQualTela].push(items[x]);
                    else
                        $scope.telas.subTelas[$scope.emQualTela].push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                let scroll_start_count = [];
                let scroll_end_count = [];
                scroll_start_count[$scope.emQualTela] = $scope["configUnidadeConsumo"]()["start_count"];
                scroll_end_count[$scope.emQualTela] = $scope["configUnidadeConsumo"]()["end_count"];
                if ($scope.scroll_start_count[$scope.emQualTela]) {
                    $scope.scroll_start_count[$scope.emQualTela] = $scope.scroll_start_count[$scope.emQualTela];
                    $scope.scroll_end_count[$scope.emQualTela] = $scope.scroll_end_count[$scope.emQualTela]
                } else {
                    $scope.scroll_start_count[$scope.emQualTela] = scroll_start_count[$scope.emQualTela];
                    $scope.scroll_end_count[$scope.emQualTela] = scroll_end_count[$scope.emQualTela]
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.scroll_start_count[$scope.emQualTela],
                txtEndCount: $scope.scroll_end_count[$scope.emQualTela],
                txtAcao: $scope.txtAcao,
                subTxtAcao: $scope.subTxtAcao
            },
            killValue: false,
            callbackHttp: async function (response) {
                var killValue = $scope["configUnidadeConsumo"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                $scope.scroll_start_count[$scope.emQualTela] = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.scroll_end_count[$scope.emQualTela] = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configSemVinculo = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configSemVinculo"]()["start_count"];
                var end_count = $scope["configSemVinculo"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtEmail: $scope.email_cliente,
                cpfcnpj_cliente: $scope.cpfcnpj_cliente
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = $scope["configSemVinculo"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === false)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true
                    } else if (killValue != undefined && killValue == false)
                        $scope.killValue = false;
                    else
                        $scope.infinite_scroll_kill = false;
                for (elem of $scope.dados.DADOS)
                    if (typeof $scope.componenteAtual["disable_botao_" + elem.CLI_ID] == "undefined")
                        $scope.componenteAtual["disable_botao_" + elem.CLI_ID] = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.alocarPessoas = function () {
        $scope.componenteAtual.pessoas = $scope.dados.MORADORES
    }
        ;
    $scope.configPagamentoADM = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.formData = {};
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.count = 1;
                var start_count = $scope["configPagamentoADM"]()["start_count"];
                var end_count = $scope["configPagamentoADM"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                filter: filterComp,
                filterLimit: $scope.filterLimit,
                txtAcao: $scope.txtAcao,
                filterLimitWithOutPay: $scope.filterLimitWithOutPay,
                card_push_id_select: $scope.card_push_id_select,
                unidade_id: $scope.unidade_id,
                pessoa_id: $scope.pessoa_id
            },
            killValue: $scope.staff_ou_condomino == 1 ? true : false,
            callbackHttp: function (response) {
                var killValue = $scope["configPagamentoADM"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.txtAcao == 2) {
                    $scope.componenteAtual.pesquisaEfetuada = 1;
                    killValue = false
                }
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if (!$scope.end_count)
                    $scope.end_count = 10;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if (!!$scope.dados.CONTROLE && $scope.dados.CONTROLE.CRYPTOACT !== undefined && $scope.dados.CONTROLE.CRYPTOACT.length > 0)
                    scop.componenteAtual.dbCryptoACT = $scope.dados.CONTROLE.CRYPTOACT;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = $scope.fimRegistros
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.entradaPeloMenu != undefined && $scope.entradaPeloMenu == false) {
                    $scope.redirectsTo($scope.ID_CARD, $scope.INDEX_CARD, $scope.ONDE_CARD);
                    $scope.entradaPeloMenu = true
                }
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configDocumentos = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configDocumentos"]()["start_count"];
                var end_count = $scope["configDocumentos"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                id_condominio: $scope.id_condominio,
                data_posicao: $scope.data_posicao,
                tipoEscolhido: $scope.tipoEscolhido,
                semData: $scope.semData,
                id_documento: $scope.id_documento,
                card_push_id_select: $scope.card_push_id_select
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = $scope["configDocumentos"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.txtAcao == 2) {
                    $scope.componenteAtual.pesquisaEfetuada = 1;
                    killValue = false
                }
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                $scope.atualizaDataCalendario();
                $scope.atualizaTiposDeConsumo();
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }, {
                    nDado: "DIAS_UTEIS",
                    nVar: "diasUteis"
                }, {
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }];
                $scope.executaDadosParalelo(lista);
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configDocumentosADM = function () {
        return {
            alocarDados: function (response) {
                scop.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                scop.esperaHTML = scop.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                var start_count = $scope["configDocumentosADM"]()["start_count"];
                var end_count = $scope["configDocumentosADM"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_condominio: $scope.variaveisTransitorias.id_condominio,
                card_push_id_select: $scope.card_push_id_select,
                data_posicao: $scope.data_posicao,
                tipoEscolhido: $scope.tipoEscolhido,
                semData: $scope.semData,
                id_documento: $scope.id_documento,
                excluidoSwitch: $scope.excluidoSwitch
            },
            killValue: false,
            callbackHttp: function (response) {
                var killValue = $scope["configDocumentosADM"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.txtAcao == 2) {
                    $scope.componenteAtual.pesquisaEfetuada = 1;
                    killValue = false
                }
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                $scope.atualizaNovaDataCalendario();
                $scope.atualizaTiposDeConsumo();
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }, {
                    nDado: "DIAS_UTEIS",
                    nVar: "diasUteis"
                }, {
                    nDado: "TIPOS_DOCUMENTOS",
                    nVar: "tipos_documentos"
                }, {
                    nDado: "CONDOMINIO_ESCOLHIDO",
                    nVar: "condominio_escolhido"
                }, {
                    nDado: "QUALCONDOMINIO",
                    nVar: "qualCondominio"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                if ($scope.card_push_id_select !== undefined)
                    $scope.deletaVarPosUso = true;
                if ($scope.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.atualizaTiposDeConsumo = async function () {
        if ($scope.txtAcao === 1)
            return await (new Promise((resolve, reject) => {
                if (typeof $scope.dados.TIPOS_CONSUMOS !== "undefined")
                    resolve($scope.dados.TIPOS_CONSUMOS);
                else
                    resolve("")
            }
            )).then((resultado) => {
                $scope.componenteAtual.tipos_consumos = resultado
            }
            ).catch((err) => {
                throw "Error: " + err;
            }
            )
    }
        ;
    $scope.atualizaNovaDataCalendario = async function () {
        try {
            $scope.busy = true;
            const promiseAtual = await new Promise((resolve, reject) => {
                if (typeof $scope.novaDados.DATA_ATUAL !== "undefined")
                    resolve($scope.novaDados.DATA_ATUAL);
                else
                    resolve("")
            }
            );
            const promiseAnterior = await new Promise((resolve, reject) => {
                if (typeof $scope.novaDados.DATA_ANTERIOR !== "undefined")
                    resolve($scope.novaDados.DATA_ANTERIOR);
                else
                    resolve("")
            }
            );
            const promisePosterior = await new Promise((resolve, reject) => {
                if (typeof $scope.novaDados.DATA_POSTERIOR !== "undefined")
                    resolve($scope.novaDados.DATA_POSTERIOR);
                else
                    resolve("")
            }
            );
            await Promise.all([promiseAtual, promiseAnterior, promisePosterior]).then((resultados) => {
                let posicoes = [{
                    ano: "ano_atual",
                    mes: "mes_atual"
                }, {
                    ano: "ano_anterior",
                    mes: "mes_anterior"
                }, {
                    ano: "ano_posterior",
                    mes: "mes_posterior"
                }];
                let x = 0;
                for (resultado of resultados) {
                    $scope.componenteAtual[posicoes[x]["ano"]] = resultado.toString().substring(0, 4);
                    $scope.componenteAtual[posicoes[x]["mes"]] = resultado.toString().substring(4, 6);
                    x++
                }
                $scope.busy = false
            }
            ).catch((err) => {
                $scope.busy = false;
                throw "Error: " + err;
            }
            )
        } catch (error) {
            $scope.busy = false;
            throw new Error(`Atualização do Calendario falhou...\n${error}`);
        }
    }
        ;
    $scope.atualizaDataCalendario = async function () {
        try {
            $scope.busy = true;
            const promiseAtual = await new Promise((resolve, reject) => {
                if (typeof $scope.dados.DATA_ATUAL !== "undefined")
                    resolve($scope.dados.DATA_ATUAL);
                else {
                    $scope.busy = false;
                    reject()
                }
            }
            );
            const promiseAnterior = await new Promise((resolve, reject) => {
                if (typeof $scope.dados.DATA_ANTERIOR !== "undefined")
                    resolve($scope.dados.DATA_ANTERIOR);
                else {
                    $scope.busy = false;
                    reject()
                }
            }
            );
            const promisePosterior = await new Promise((resolve, reject) => {
                if (typeof $scope.dados.DATA_POSTERIOR !== "undefined")
                    resolve($scope.dados.DATA_POSTERIOR);
                else {
                    $scope.busy = false;
                    reject()
                }
            }
            );
            await Promise.all([promiseAtual, promiseAnterior, promisePosterior]).then((resultados) => {
                let posicoes = [{
                    ano: "ano_atual",
                    mes: "mes_atual"
                }, {
                    ano: "ano_anterior",
                    mes: "mes_anterior"
                }, {
                    ano: "ano_posterior",
                    mes: "mes_posterior"
                }];
                let x = 0;
                for (resultado of resultados) {
                    $scope.componenteAtual[posicoes[x]["ano"]] = resultado.toString().substring(0, 4);
                    $scope.componenteAtual[posicoes[x]["mes"]] = resultado.toString().substring(4, 6);
                    x++
                }
                $scope.busy = false
            }
            ).catch((err) => {
                console.log(err);
                $scope.busy = false;
                throw "Error: " + err;
            }
            )
        } catch (error) {
            $scope.busy = false;
            throw new Error(`Atualização do Calendario falhou...\n${error}`);
        }
    }
        ;
    $scope.getCryptoQRCode = async function () {
        if ($scope.txtAcao === 1)
            return await (new Promise((resolve, reject) => {
                if (typeof $scope.dados.CONTROLE.CRYPTO_QR_CODE_AVULSO !== "undefined")
                    resolve($scope.dados.CONTROLE.CRYPTO_QR_CODE_AVULSO);
                else
                    resolve("")
            }
            )).then((resultado) => {
                $scope.componenteAtual.cryptoQRCode = resultado
            }
            ).catch((err) => {
                throw "Error: " + err;
            }
            )
    }
        ;
    $scope.atualizaMesesSelect = async function () {
        const selectMes = await new Promise((resolve, reject) => {
            if (typeof $scope.dados.SELECT_MES !== "undefined")
                resolve($scope.dados.SELECT_MES);
            else {
                $scope.busy = false;
                reject()
            }
        }
        );
        await Promise.all([selectMes]).then((resultados) => {
            $scope.componenteAtual.selectMes = resultados[0];
            $scope.busy = false
        }
        ).catch((err) => {
            $scope.busy = false;
            throw "Error: " + err;
        }
        )
    }
        ;
    $scope.atualizaSelectListaVisita = async function () {
        $scope.busy = true;
        const selectAno = await new Promise((resolve, reject) => {
            if (typeof $scope.dados.SELECT_ANO !== "undefined")
                resolve($scope.dados.SELECT_ANO);
            else {
                $scope.busy = false;
                reject()
            }
        }
        );
        const selectMes = await new Promise((resolve, reject) => {
            if (typeof $scope.dados.SELECT_MES !== "undefined")
                resolve($scope.dados.SELECT_MES);
            else {
                $scope.busy = false;
                reject()
            }
        }
        );
        await Promise.all([selectAno, selectMes]).then((resultados) => {
            $scope.componenteAtual.selectAno = resultados[0];
            $scope.componenteAtual.selectMes = resultados[1];
            $scope.busy = false
        }
        ).catch((err) => {
            $scope.busy = false;
            throw "Error: " + err;
        }
        )
    }
        ;
    $scope.configTeste = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.formData = {};
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.count = 1;
                var start_count = $scope["configTeste"]()["start_count"];
                var end_count = $scope["configTeste"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                data_info: $scope.data_info
            },
            killValue: true,
            callbackHttp: function (response) {
                var killValue = $scope["configTeste"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.CONSULTACPF_RETORNO === 0 && $scope.items.length === 0)
                    angular.element("#modalPergunta_retornoBanco").modal("show");
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    killValue = false;
                    $scope.fimRegistros = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 1)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configCorrespondenciaNova = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configCorrespondenciaNova"]()["start_count"];
                var end_count = $scope["configCorrespondenciaNova"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                id_correspondencia: $scope.id_correspondencia,
                entreguesSwitch: $scope.entreguesSwitch,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade,
                str_string: $scope.str_string,
                data_posicao: $scope.data_posicao
            },
            killValue: false,
            callbackHttp: async function (response) {
                let killValue = $scope["configCorrespondenciaNova"]()["killValue"];
                if ($scope.killValue != undefined)
                    killValue = $scope.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                $scope.atualizaNovaDataCalendario();
                const lista = [{
                    nDado: "DATASERVIDOR",
                    nVar: "dataInicio"
                }];
                $scope.novaDados.alocarNumaVar(lista);
                if ($scope.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configCorrespondenciaNovaCond = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configCorrespondenciaNovaCond"]()["start_count"];
                var end_count = $scope["configCorrespondenciaNovaCond"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                id_correspondencia: $scope.id_correspondencia,
                entreguesSwitch: $scope.entreguesSwitch,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade
            },
            killValue: false,
            callbackHttp: async function (response) {
                let killValue = $scope["configCorrespondenciaNovaCond"]()["killValue"];
                if ($scope.killValue != undefined)
                    killValue = $scope.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configCorrespondenciaAdm = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configCorrespondenciaAdm"]()["start_count"];
                var end_count = $scope["configCorrespondenciaAdm"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade
            },
            killValue: true,
            callbackHttp: async function (response) {
                let killValue = $scope["configCorrespondenciaAdm"]()["killValue"];
                if ($scope.componenteAtual.trocaScroll === 1)
                    killValue = false;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configCorrespondencia = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                for (var x = 0; x < items.length; x++) {
                    $scope.items.push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configCorrespondencia"]()["start_count"];
                var end_count = $scope["configCorrespondencia"]()["end_count"];
                if ($scope.start_count) {
                    $scope.start_count = $scope.start_count;
                    $scope.end_count = $scope.end_count
                } else {
                    $scope.start_count = start_count;
                    $scope.end_count = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.start_count,
                txtEndCount: $scope.end_count,
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade
            },
            killValue: true,
            callbackHttp: async function (response) {
                let killValue = $scope["configCorrespondencia"]()["killValue"];
                $scope.busy = false;
                $scope.loaded = true;
                $scope.start_count = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.end_count = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configAgendaLocacao = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configAgendaLocacao"]()["start_count"];
                var end_count = $scope["configAgendaLocacao"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                entreguesSwitch: $scope.entreguesSwitch,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade,
                id_reserva: $scope.id_reserva,
                str_string: $scope.str_string
            },
            killValue: false,
            callbackHttp: async function (response) {
                let killValue = $scope["configAgendaLocacao"]()["killValue"];
                if ($scope.killValue != undefined)
                    killValue = $scope.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configVerAgendaLocacao = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.novaAjusteDados(response.data, $scope.qualDados);
                $scope.esperaHTML = $scope.items.length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                var start_count = $scope["configVerAgendaLocacao"]()["start_count"];
                var end_count = $scope["configVerAgendaLocacao"]()["end_count"];
                if ($scope.novaDados.startCount[$scope.qualDados] !== undefined) {
                    $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.startCount[$scope.qualDados];
                    $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.endCount[$scope.qualDados]
                } else {
                    $scope.novaDados.startCount[$scope.qualDados] = start_count;
                    $scope.novaDados.endCount[$scope.qualDados] = end_count
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.novaDados.startCount[$scope.qualDados],
                txtEndCount: $scope.novaDados.endCount[$scope.qualDados],
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                id_pessoa: $scope.id_pessoa,
                id_unidade: $scope.id_unidade,
                diaEvento: $scope.diaEvento,
                recurso: $scope.recurso
            },
            killValue: true,
            callbackHttp: async function (response) {
                let killValue = $scope["configVerAgendaLocacao"]()["killValue"];
                if ($scope.killValue != undefined)
                    killValue = $scope.killValue;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.novaDados.startCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTSTARTCOUNT;
                $scope.novaDados.endCount[$scope.qualDados] = $scope.novaDados.CONTROLE.TXTENDCOUNT;
                if ($scope.novaDados.CONTROLE.CRYPTOINS !== undefined && $scope.novaDados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.novaDados.CONTROLE.CRYPTOINS;
                if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.novaDados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.novaDados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.novaDados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.novaDados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false && !$scope.infinite_scroll_kill) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    }
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if (response.data.DATASERVIDOR)
                    $scope.componenteAtual.dataInicio = response.data.DATASERVIDOR;
                if ($scope.novaDados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.novaDados.CONTROLE.STATUS = 1;
                    $scope.novaDados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.configAcessoVisitante = function () {
        return {
            alocarDados: function (response) {
                $scope.busy = true;
                $scope.dados = response.data;
                items = response.data.DADOS;
                if ($scope.telas.principal[$scope.emQualTela] === undefined)
                    $scope.telas.principal[$scope.emQualTela] = [];
                for (var x = 0; x < items.length; x++) {
                    if (!$scope.usarSubTela)
                        $scope.telas.principal[$scope.emQualTela].push(items[x]);
                    else
                        $scope.telas.subTelas[$scope.emQualTela].push(items[x]);
                    setTimeout(function () {
                        $('[data-toggle="tooltip"]').tooltip();
                        $("body").removeClass("sidebar-open");
                        $(".backdrop-sidebar").remove()
                    }, 300)
                }
                $scope.esperaHTML = $scope.telas.principal[$scope.emQualTela].length == 0 ? true : false;
                $scope.busy = false
            },
            setting: function () {
                $scope.url_execute = dbCrypto;
                $scope.infinite_scroll_kill = true;
                $scope.busy = true;
                $scope.hide = true;
                $scope.Filter = filterComp;
                $scope.Filter === true ? $scope.infinite_scroll_kill = true : $scope.infinite_scroll_kill = false;
                $scope.formData = {};
                $scope.count = 1;
                $scope.esperaHTML = false;
                $scope.excecao = $scope["configAcessoVisitante"]()["excecao"];
                let scroll_start_count = [];
                let scroll_end_count = [];
                scroll_start_count[$scope.emQualTela] = $scope["configAcessoVisitante"]()["start_count"];
                scroll_end_count[$scope.emQualTela] = $scope["configAcessoVisitante"]()["end_count"];
                if ($scope.scroll_start_count[$scope.emQualTela]) {
                    $scope.scroll_start_count[$scope.emQualTela] = $scope.scroll_start_count[$scope.emQualTela];
                    $scope.scroll_end_count[$scope.emQualTela] = $scope.scroll_end_count[$scope.emQualTela]
                } else {
                    $scope.scroll_start_count[$scope.emQualTela] = scroll_start_count[$scope.emQualTela];
                    $scope.scroll_end_count[$scope.emQualTela] = scroll_end_count[$scope.emQualTela]
                }
            },
            start_count: 1,
            end_count: 10,
            dataList: {
                txtStartCount: $scope.scroll_start_count[$scope.emQualTela],
                txtEndCount: $scope.scroll_end_count[$scope.emQualTela],
                txtAcao: $scope.txtAcao,
                excecao: $scope.excecao,
                str_string: $scope.str_string,
                data_posicao: $scope.data_posicao
            },
            excecao: AppMobile ? true : false,
            killValue: true,
            callbackHttp: async function (response) {
                if ($scope.txtAcao === 4 || $scope.txtAcao === 2) {
                    $scope.atualizaDataCalendario();
                    $scope.atualizaSelectListaVisita()
                }
                if ($scope.txtAcao === 5)
                    $scope.atualizaMesesSelect();
                let killValue = $scope["configAcessoVisitante"]()["killValue"];
                if ($scope.emQualTela !== 0)
                    killValue = false;
                $scope.busy = false;
                $scope.loaded = true;
                $scope.scroll_start_count[$scope.emQualTela] = $scope.dados.CONTROLE.TXTSTARTCOUNT;
                $scope.scroll_end_count[$scope.emQualTela] = $scope.dados.CONTROLE.TXTENDCOUNT;
                if ($scope.dados.DADOS.length === 0 || $scope.Filter === true) {
                    $scope.infinite_scroll_kill = true;
                    $scope.fimRegistros = true
                } else {
                    $scope.fimRegistros = false;
                    $scope.infinite_scroll_kill = false
                }
                if ($scope.dados.CONTROLE.CRYPTOINS !== undefined && $scope.dados.CONTROLE.CRYPTOINS.length > 0)
                    dbCryptoINS = $scope.dados.CONTROLE.CRYPTOINS;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    $timeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else if ($scope.dados.CONTROLE.STATUS === 0 && $scope.required === false)
                    $scope.formData.txtSenha = null;
                else if ($scope.dados.CONTROLE.STATUS === 1 && $scope.required === true)
                    if (killValue != undefined && killValue == true) {
                        $scope.killValue = true;
                        $scope.infinite_scroll_kill = true;
                        $scope.fimRegistros = false
                    } else if (killValue != undefined && killValue == false) {
                        $scope.killValue = false;
                        $scope.infinite_scroll_kill = false
                    } else
                        $scope.infinite_scroll_kill = false;
                $scope.getCryptoQRCode();
                $timeout(function () {
                    $scope.filter_box = true
                }, 1E3);
                if ($scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                    $window.scrollTo(0, 0);
                    $scope.dados.CONTROLE.STATUS = 1;
                    $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                    $scope.promptReload = false;
                    $scope.alertShowAll = false;
                    $scope.modalAlertShow = true
                }
            }
        }
    }
        ;
    $scope.ajusteDados = function (data, qualDados) {
        const elemData = data;
        if (data[qualDados].length === 0) {
            $scope.infinite_scroll_kill = true;
            $scope.fimRegistros = true;
            $scope.items.fimDelinha = true
        } else {
            $scope.fimRegistros = false;
            $scope.infinite_scroll_kill = false;
            $scope.items.fimDelinha = false
        }
        const arrayData = Object.keys(data);
        const tmpData = Object.keys($scope.dados);
        for (value of arrayData)
            if (!tmpData.includes(value) || tmpData.includes(value) && !/^controle$|^alerta$|^dados$|^dados_/.test(value.toLowerCase())) {
                if (/^dados$/.test(value.toLowerCase()))
                    $scope.items = elemData[value];
                $scope.dados[value] = elemData[value]
            } else {
                if (/^dados_/.test(value.toLowerCase()) && elemData[value].length > 0)
                    for (x in elemData[value])
                        $scope.dados[value].push(elemData[value][x]);
                if (/^dados$/.test(value.toLowerCase()) && elemData[value].length > 0) {
                    $scope.dados[value] = elemData[value];
                    for (x in elemData[value]) {
                        $scope.items.push(elemData[value][x]);
                        setTimeout(function () {
                            $('[data-toggle="tooltip"]').tooltip();
                            $("body").removeClass("sidebar-open");
                            $(".backdrop-sidebar").remove()
                        }, 300)
                    }
                }
                if (/^controle$|^alerta$/.test(value.toLowerCase()))
                    $scope.dados[value] = elemData[value]
            }
    }
        ;
    $scope.formatarDataExec = function (key, value) {
        let reg = /(Janeiro?|Fevereiro?|Março?|Abril?|Maio?|Junho?|Julho?|Agosto?|Setembro?|Outubro?|Novembro?|Dezembro),\s+([1-9]|(0[0-9])|(1[0-9])|(2[0-9])|(3[0-1]))\s+[0-9]{4}\s+([0-9]|(0[0-9])|(1[0-9])|(2[0-3])):((0[0-9])|(1[0-9])|(2[0-9])|(3[0-9])|(4[0-9])|(5[0-9])):((0[0-9])|(1[0-9])|(2[0-9])|(3[0-9])|(4[0-9])|(5[0-9]))/gm;
        let mes, dia, ano, hora, minuto, segundo;
        const meses = {
            "Janeiro": 0,
            "Fevereiro": 1,
            "Março": 2,
            "Abril": 3,
            "Maio": 4,
            "Junho": 5,
            "Julho": 6,
            "Agosto": 7,
            "Setembro": 8,
            "Outubro": 9,
            "Novembro": 10,
            "Dezembro": 11
        };
        if (typeof value == "string")
            if (reg.test(value)) {
                mes = value.split(",")[0];
                dia = value.split(" ")[1];
                ano = value.split(" ")[2];
                hora = value.split(" ")[3].split(":")[0];
                minuto = value.split(" ")[3].split(":")[1];
                segundo = value.split(" ")[3].split(":")[2];
                return new Date(ano, meses[mes], Number(dia), hora, minuto, segundo)
            }
        return value
    }
        ;
    $scope.novaAjusteDados = function (data, qualDados) {
        try {
            const elemData = data;
            if (!data)
                throw new Error(`Não foi alocado data na novaAjusteDados...`);
            if (!qualDados)
                throw new Error(`Não foi dito qual dado a ser usado na novaAjusteDados...`);
            if (!data || !data[qualDados] || data[qualDados].length === 0) {
                $scope.infinite_scroll_kill = true;
                $scope.fimRegistros = true;
                $scope.items.fimDelinha = true
            } else {
                $scope.fimRegistros = false;
                $scope.infinite_scroll_kill = false;
                $scope.items.fimDelinha = false
            }
            const arrayData = Object.keys(data);
            const tmpData = Object.keys($scope.novaDados);
            for (value of arrayData) {
                if (/^startCount$|^endCount$|^limpezaDados$|^setEndStartCount/.test(value.toLowerCase()))
                    continue;
                if (!tmpData.includes(value) || tmpData.includes(value) && !/^controle$|^alerta$|^dados$|^dados_/.test(value.toLowerCase())) {
                    if (/^dados$/.test(value.toLowerCase()))
                        for (x in elemData[value]) {
                            $scope.items.push(elemData[value][x]);
                            setTimeout(function () {
                                $('[data-toggle="tooltip"]').tooltip();
                                $("body").removeClass("sidebar-open");
                                $(".backdrop-sidebar").remove()
                            }, 300)
                        }
                    $scope.novaDados[value] = elemData[value]
                } else {
                    if (/^dados_/.test(value.toLowerCase()) && elemData[value].length > 0)
                        for (x in elemData[value])
                            $scope.novaDados[value].push(elemData[value][x]);
                    if (/^dados$/.test(value.toLowerCase()) && elemData[value].length > 0) {
                        $scope.novaDados[value] = elemData[value];
                        for (x in elemData[value]) {
                            $scope.items.push(elemData[value][x]);
                            setTimeout(function () {
                                $('[data-toggle="tooltip"]').tooltip();
                                $("body").removeClass("sidebar-open");
                                $(".backdrop-sidebar").remove()
                            }, 300)
                        }
                    }
                    if (/^controle$|^alerta$/.test(value.toLowerCase())) {
                        $scope.novaDados[value] = elemData[value];
                        $scope.dados[value] = elemData[value]
                    }
                }
            }
        } catch (error) {
            $scope.mensagemDeErroEmModal("Ops...Ocorreu um erro inesperado", "danger");
            throw new Error(`Erro na novaAjusteDados...`);
        }
    }
        ;
    $scope.executeNew = function (config) {
        if (dbCrypto !== null) {
            $scope.esperaHTML = false;
            try {
                $scope[config]().setting()
            } catch (error) {
                $scope.formErrorJs(error);
                throw new Error(`Setting falhou...\n ${error}`);
            }
            try {
                $scope.busy = true;
                $http({
                    url: RemoteURL + "inicio.cfm?instance=" + $scope.url_execute,
                    method: "POST",
                    data: $scope[config]()["dataList"],
                    crossDomain: true,
                    xhrFields: {
                        withCredentials: true
                    }
                }).then(function (response) {
                    try {
                        let dados = JSON.parse(JSON.stringify(response.data), $scope.formatarDataExec);
                        response.data = dados;
                        $scope[config]().alocarDados(response);
                        $scope[config]().callbackHttp(response)
                    } catch (error) {
                        $scope.busy = false;
                        $scope.infinite_scroll_kill = true;
                        $scope.formErrorJs(error)
                    }
                }, function (responseError) {
                    $scope.busy = false;
                    $scope.infinite_scroll_kill = true;
                    $scope.errRetInt(responseError)
                })
            } catch (error) {
                $scope.busy = false;
                $scope.formErrorJs(error);
                $scope.errRet(true)
            }
        }
    }
        ;
    $scope.executeNova = function (config) {
        function jsJaCarregou(asyncFunc, onSuccess, onFailure, customTries) {
            let tries = typeof customTries === "undefined" ? 50 : customTries;
            let interval = setTimeout(function () {
                if (typeof asyncFunc !== "function") {
                    onSuccess("Unavailable");
                    return
                }
                asyncFunc().then(function (result) {
                    if (result === true || tries < 0)
                        onSuccess(result);
                    else
                        jsJaCarregou(asyncFunc, onSuccess, onFailure, tries - 1)
                }).catch(function (e) {
                    $scope.busy = false;
                    clearInterval(interval);
                    onFailure(e)
                })
            }, 100)
        }
        function execute() {
            if (dbCrypto !== null) {
                if (typeof $scope.componenteAtual[config] !== "function")
                    return;
                $scope.esperaHTML = false;
                $scope.componenteAtual[config]().setting();
                try {
                    $http({
                        url: RemoteURL + "inicio.cfm?instance=" + $scope.url_execute,
                        method: "POST",
                        data: $scope.componenteAtual[config]()["dataList"],
                        crossDomain: true,
                        xhrFields: {
                            withCredentials: true
                        }
                    }).then(function (response) {
                        $scope.componenteAtual[config]().alocarDados(response);
                        $scope.componenteAtual[config]().callbackHttp(response)
                    }
                        .bind(this)).catch(function (responseError) {
                            $scope.busy = false;
                            $scope.errRetInt(responseError)
                        }),
                        function (response) {
                            $scope.busy = false;
                            $scope.formErrorJs({
                                stack: "Error na função executeNova",
                                message: "Error na função executeNova"
                            });
                            $scope.errRet(true)
                        }
                } catch (error) {
                    $scope.busy = false;
                    $scope.formErrorJs(error);
                    $scope.errRet(true)
                }
            }
        }
        async function jaCarregou() {
            return await new Promise((resolve, reject) => {
                $scope.busy = true;
                if ($scope.componenteAtual.componenteCarregado)
                    resolve(true);
                else
                    resolve(false)
            }
            )
        }
        execute()
    }
        ;
    $scope.settingCalendar = function () {
        if ($scope.componenteAtual.jaCarregouCalendario == true)
            return;
        $scope.events_Json = [];
        $scope.formData.qtd_mes = 0;
        var qtd_mes = 0;
        $scope.calendarEl = document.getElementById("calendar");
        $scope.calendar = new FullCalendar.Calendar($scope.calendarEl, {
            plugins: ["dayGrid", "timeGrid", "list", "bootstrap"],
            locale: "pt-br",
            timeZone: "UTC",
            themeSystem: "bootstrap",
            customButtons: {
                prev: {
                    click: function () {
                        if ($scope.busy)
                            return;
                        $scope.calendar.prev();
                        $scope.formData.qtd_mes = qtd_mes - 1;
                        qtd_mes--;
                        $scope.formData.txtAcao = 0;
                        $scope.paramHeaders.parametroAnterior = $scope.formData.qtd_mes + 1;
                        $scope.buttonPrev("DADOS_CALENDARIO_" + qtd_mes);
                        $scope.$apply()
                    }
                },
                next: {
                    click: function () {
                        if ($scope.busy)
                            return;
                        $scope.calendar.next();
                        $scope.formData.qtd_mes = qtd_mes + 1;
                        qtd_mes++;
                        $scope.formData.txtAcao = 0;
                        $scope.paramHeaders.parametroAnterior = $scope.formData.qtd_mes - 1;
                        $scope.buttonNext("DADOS_CALENDARIO_" + qtd_mes);
                        $scope.$apply()
                    }
                },
                today: {
                    text: "Hoje",
                    click: function () {
                        $scope.calendar.today();
                        $scope.formData.qtd_mes = 0;
                        qtd_mes = 0;
                        $scope.$apply()
                    }
                }
            },
            header: {
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,listMonth"
            },
            eventClick: function (info) {
                $("#detalhamentoCalendar").modal("show");
                $scope.eventObj = info.event;
                $scope.modal_calendar($scope.eventObj.extendedProps, info.event.id);
                $(".add_cor").css("background-color", $scope.eventObj.backgroundColor);
                $scope.$apply()
            },
            weekNumbers: false,
            eventLimit: false,
            event: $scope.events_Json,
            eventRender: function (info) {
                if (info.view.type === "listMonth")
                    info.el.style.backgroundColor = "#F5FFEE"
            }
        });
        for (var i = 0; i < $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes].length; i++)
            $scope.calendar.addEvent({
                id: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].ID,
                title: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].NOME,
                start: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].DT_INICIO,
                end: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].DT_FIM,
                color: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].REFERENCIA_COR_EVENTO,
                allDay: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].ALL_DAY,
                info_modal_titulo: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].TIPO_EVENTO,
                info_modal_nome: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].NOME,
                info_modal_local: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].LOCAL,
                info_modal_inicio: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].DT_INICIO_CONVERTIDA,
                info_modal_fim: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].DT_FIM_CONVERTIDA,
                info_modal_descricao: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].DESCRICAO,
                info_modal_tipo_nn: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].TIPO,
                info_modal_comunicado: $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes][i].COMUNICADO,
                event_selected: i
            });
        $scope.calendar.render();
        $scope.componenteAtual.jaCarregouCalendario = true
    }
        ;
    $scope.buttonPrev = function (qtd_mes) {
        if ($scope.dados[qtd_mes] == undefined)
            return $scope.formAjax()
    }
        ;
    $scope.buttonNext = function (qtd_mes) {
        if ($scope.dados[qtd_mes] == undefined)
            return $scope.formAjax()
    }
        ;
    $scope.renderFullCalendar = function () {
        if ($scope.dados["DADOS_CALENDARIO_" + $scope.paramHeaders.parametroAnterior].length > 0)
            var JSON_ANTERIOR = $scope.dados["DADOS_CALENDARIO_" + $scope.paramHeaders.parametroAnterior];
        else
            var JSON_ANTERIOR = [];
        if ($scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes].length > 0)
            var JSON_NOVO = $scope.dados["DADOS_CALENDARIO_" + $scope.formData.qtd_mes];
        else
            var JSON_NOVO = [];
        result = JSON_NOVO.filter((ar) => !JSON_ANTERIOR.find((rm) => rm.ID == ar.ID && rm.TIPO == ar.TIPO && ar.TIPO !== 3 && ar.TIPO !== 4 && ar.TIPO !== 5));
        for (var i = 0; i < result.length; i++)
            $scope.calendar.addEvent({
                id: result[i].ID,
                title: result[i].NOME,
                start: result[i].DT_INICIO,
                end: result[i].DT_FIM,
                color: result[i].REFERENCIA_COR_EVENTO,
                allDay: result[i].ALL_DAY,
                info_modal_titulo: result[i].TIPO_EVENTO,
                info_modal_nome: result[i].NOME,
                info_modal_local: result[i].LOCAL,
                info_modal_inicio: result[i].DT_INICIO_CONVERTIDA,
                info_modal_fim: result[i].DT_FIM_CONVERTIDA,
                info_modal_descricao: result[i].DESCRICAO,
                info_modal_tipo_nn: result[i].TIPO,
                info_modal_comunicado: result[i].COMUNICADO,
                event_selected: i
            });
        $scope.calendar.render()
    }
        ;
    $scope.saveJson = function () {
        $scope.carrega_segunda_via_card = $scope.dados.CARREGASEGUNDAVIA;
        $scope.carrega_reservas_card = $scope.dados.CARREGARESERVAS;
        $scope.carrega_votacoes_card = $scope.dados.CARREGAVOTACOES;
        $scope.carrega_foto_card = $scope.dados.CARREGAFOTOS;
        $scope.carrega_mural_card = $scope.dados.MURAL;
        $scope.staff_ou_condomino = $scope.dados.MENU_SIDEBAR[0].TAA_STAFF;
        $scope.settingSwiperJsMySwiperCardDestaque();
        $scope.settingSwiperJsMySwiperFotos()
    }
        ;
    $(document).ready(function () {
        if (performance.navigation.type == 1) {
            $scope.hideLoaderMain = false;
            if ($scope.AppMobile && $scope.indexver > 3)
                $state.go("inicio", {
                    provider: "index_app.html?AppMobile=" + $scope.indexver,
                    db1: 0
                });
            else
                $state.go("inicio", {
                    provider: "index.html",
                    db1: 0
                });
            $window.scrollTo(0, 0)
        }
    });
    $scope.settingSwiperJsMySwiperCardInfoGeral = function () {
        if ($scope.carrega_mural_card == undefined) {
            $scope.count_window = 0;
            $scope.qtd_slides_per_view_768 = 1;
            $scope.qtd_slides_per_view_1200 = 1;
            $scope.qtd_slides_per_view_3000 = 1;
            $scope.qtd_space_between_768 = 1;
            $scope.qtd_space_between_1200 = 1;
            $scope.qtd_space_between_3000 = 1;
            $scope.time_auto_play = 0
        } else if ($scope.carrega_mural_card.length > 3) {
            $scope.qtd_slides_per_view_768 = 1;
            $scope.qtd_slides_per_view_1200 = 2;
            $scope.qtd_slides_per_view_3000 = 3;
            $scope.qtd_space_between_768 = 1;
            $scope.qtd_space_between_1200 = 20;
            $scope.qtd_space_between_3000 = 50;
            $scope.time_auto_play = 2E3
        } else if ($scope.carrega_mural_card.length == 3) {
            $scope.qtd_slides_per_view_768 = 1;
            $scope.qtd_slides_per_view_1200 = 2;
            $scope.qtd_slides_per_view_3000 = 3;
            $scope.qtd_space_between_768 = 1;
            $scope.qtd_space_between_1200 = 20;
            $scope.qtd_space_between_3000 = 50;
            if ($scope.screenW < 2)
                $scope.time_auto_play = 2E3;
            else if ($scope.screenW == 2 || $scope.screenW == 3)
                $scope.time_auto_play = 2E3;
            else if ($scope.screenW > 3)
                $scope.time_auto_play = 0
        } else if ($scope.carrega_mural_card.length == 2) {
            $scope.qtd_slides_per_view_768 = 1;
            $scope.qtd_slides_per_view_1200 = 2;
            $scope.qtd_slides_per_view_3000 = 2;
            $scope.qtd_space_between_768 = 1;
            $scope.qtd_space_between_1200 = 20;
            $scope.qtd_space_between_3000 = 20;
            if ($scope.screenW < 2)
                $scope.time_auto_play = 2E3;
            else if ($scope.screenW == 2 || $scope.screenW == 3)
                $scope.time_auto_play = 0;
            else if ($scope.screenW > 3)
                $scope.time_auto_play = 0
        } else if ($scope.carrega_mural_card.length == 1) {
            $scope.qtd_slides_per_view_768 = 1;
            $scope.qtd_slides_per_view_1200 = 1;
            $scope.qtd_slides_per_view_3000 = 1;
            $scope.qtd_space_between_768 = 1;
            $scope.qtd_space_between_1200 = 1;
            $scope.qtd_space_between_3000 = 1;
            $scope.time_auto_play = 0
        }
        $(window).on("resize", function () {
            if ($scope.paramHeaders.tela_inicial == true) {
                try {
                    if ($scope.mySwiperCardInfoGeral)
                        $scope.mySwiperCardInfoGeral.destroy(true, true)
                } catch (e) {
                    console.log(e.message)
                }
                $scope.qtd_slides_per_view_768 = "";
                $scope.qtd_slides_per_view_1200 = "";
                $scope.qtd_slides_per_view_3000 = "";
                $scope.qtd_space_between_768 = "";
                $scope.qtd_space_between_1200 = "";
                $scope.qtd_space_between_3000 = "";
                $scope.time_auto_play = "";
                if ($scope.carrega_mural_card == undefined) {
                    $scope.qtd_slides_per_view_768 = 1;
                    $scope.qtd_slides_per_view_1200 = 1;
                    $scope.qtd_slides_per_view_3000 = 1;
                    $scope.qtd_space_between_768 = 1;
                    $scope.qtd_space_between_1200 = 1;
                    $scope.qtd_space_between_3000 = 1;
                    $scope.time_auto_play = 0
                } else if ($scope.carrega_mural_card.length > 3) {
                    $scope.qtd_slides_per_view_768 = 1;
                    $scope.qtd_slides_per_view_1200 = 2;
                    $scope.qtd_slides_per_view_3000 = 3;
                    $scope.qtd_space_between_768 = 1;
                    $scope.qtd_space_between_1200 = 20;
                    $scope.qtd_space_between_3000 = 50;
                    $scope.time_auto_play = 2E3
                } else if ($scope.carrega_mural_card.length == 3) {
                    $scope.qtd_slides_per_view_768 = 1;
                    $scope.qtd_slides_per_view_1200 = 2;
                    $scope.qtd_slides_per_view_3000 = 3;
                    $scope.qtd_space_between_768 = 1;
                    $scope.qtd_space_between_1200 = 20;
                    $scope.qtd_space_between_3000 = 50;
                    if ($scope.screenW < 2)
                        $scope.time_auto_play = 2E3;
                    else if ($scope.screenW == 2 || $scope.screenW == 3)
                        $scope.time_auto_play = 2E3;
                    else if ($scope.screenW > 3)
                        $scope.time_auto_play = 0
                } else if ($scope.carrega_mural_card.length == 2) {
                    $scope.qtd_slides_per_view_768 = 1;
                    $scope.qtd_slides_per_view_1200 = 2;
                    $scope.qtd_slides_per_view_3000 = 2;
                    $scope.qtd_space_between_768 = 1;
                    $scope.qtd_space_between_1200 = 20;
                    $scope.qtd_space_between_3000 = 20;
                    if ($scope.screenW < 2)
                        $scope.time_auto_play = 2E3;
                    else if ($scope.screenW == 2 || $scope.screenW == 3)
                        $scope.time_auto_play = 0;
                    else if ($scope.screenW > 3)
                        $scope.time_auto_play = 0
                } else if ($scope.carrega_mural_card.length == 1) {
                    $scope.qtd_slides_per_view_768 = 1;
                    $scope.qtd_slides_per_view_1200 = 1;
                    $scope.qtd_slides_per_view_3000 = 1;
                    $scope.qtd_space_between_768 = 1;
                    $scope.qtd_space_between_1200 = 1;
                    $scope.qtd_space_between_3000 = 1;
                    $scope.time_auto_play = 0
                }
                $scope.mySwiperCardInfoGeral = new Swiper(".swiper-container-infoCard", {
                    observer: true,
                    loop: false,
                    pagination: ".swiper-pagination",
                    paginationClickable: true,
                    autoplay: $scope.time_auto_play,
                    autoplayDisableOnInteraction: true,
                    breakpoints: {
                        768: {
                            slidesPerView: $scope.qtd_slides_per_view_768,
                            spaceBetween: $scope.qtd_space_between_768
                        },
                        1200: {
                            slidesPerView: $scope.qtd_slides_per_view_1200,
                            spaceBetween: $scope.qtd_space_between_1200
                        },
                        3E3: {
                            slidesPerView: $scope.qtd_slides_per_view_3000,
                            spaceBetween: $scope.qtd_space_between_3000
                        }
                    },
                    onClick: function (sw, e) {
                        sw.stopAutoplay(),
                            e.preventDefault()
                    }
                })
            }
        });
        $scope.mySwiperCardInfoGeral = new Swiper(".swiper-container-infoCard", {
            observer: true,
            loop: false,
            pagination: ".swiper-pagination",
            paginationClickable: true,
            autoplay: $scope.time_auto_play,
            autoplayDisableOnInteraction: true,
            breakpoints: {
                768: {
                    slidesPerView: $scope.qtd_slides_per_view_768,
                    spaceBetween: $scope.qtd_space_between_768
                },
                1200: {
                    slidesPerView: $scope.qtd_slides_per_view_1200,
                    spaceBetween: $scope.qtd_space_between_1200
                },
                3E3: {
                    slidesPerView: $scope.qtd_slides_per_view_3000,
                    spaceBetween: $scope.qtd_space_between_3000
                }
            },
            onClick: function (sw, e) {
                sw.stopAutoplay(),
                    e.preventDefault()
            }
        })
    }
        ;
    $scope.settingSwiperJsMySwiperFotos = function () {
        $(window).on("resize", function () {
            if ($scope.paramHeaders.tela_inicial == true) {
                $scope.mySwiperFotos.destroy(true, true);
                $scope.mySwiperFotos = new Swiper(".swiper-container-foto", {
                    observer: true,
                    loop: true,
                    updateOnWindowResize: true,
                    pagination: ".swiper-pagination",
                    paginationClickable: true,
                    autoplay: 1500,
                    autoplayDisableOnInteraction: true,
                    slidesPerView: 4,
                    spaceBetween: 8,
                    onClick: function (sw, e) {
                        sw.stopAutoplay(),
                            e.preventDefault()
                    }
                });
                setTimeout(function () {
                    $scope.mySwiperFotos.createLoop()
                }, 500)
            }
        });
        $scope.mySwiperFotos = new Swiper(".swiper-container-foto", {
            observer: true,
            loop: true,
            pagination: ".swiper-pagination",
            paginationClickable: true,
            autoplay: 1500,
            autoplayDisableOnInteraction: true,
            slidesPerView: 4,
            spaceBetween: 8,
            onClick: function (sw, e) {
                sw.stopAutoplay(),
                    e.preventDefault()
            }
        });
        setTimeout(function () {
            if (typeof $scope.mySwiperFotos.createLoop == "function")
                $scope.mySwiperFotos.createLoop()
        }, 500)
    }
        ;
    $scope.settingSwiperJsMySwiperCardDestaque = function (loop = true) {
        console.log("@@@@ e o loop ta true ou false", loop);
        if ($scope.screenW < 2)
            $scope.time_auto_play_card_destaque = 2E3;
        else if ($scope.screenW == 2 || $scope.screenW == 3)
            $scope.time_auto_play_card_destaque = 2E3;
        else if ($scope.screenW > 3)
            $scope.time_auto_play_card_destaque = 2E3;
        $(window).on("resize", function () {
            if ($scope.paramHeaders.tela_inicial == true) {
                $scope.mySwiperCardDestaque.destroy(true, true);
                $scope.time_auto_play_card_destaque = "";
                if ($scope.screenW < 2)
                    $scope.time_auto_play_card_destaque = 2E3;
                else if ($scope.screenW == 2 || $scope.screenW == 3)
                    $scope.time_auto_play_card_destaque = 2E3;
                else if ($scope.screenW > 3)
                    $scope.time_auto_play_card_destaque = 0;
                $scope.mySwiperCardDestaque = new Swiper(".swiper-container-destaque", {
                    observer: true,
                    observeParents: true,
                    loop: loop,
                    pagination: ".swiper-pagination",
                    paginationClickable: true,
                    autoplay: $scope.time_auto_play_card_destaque,
                    autoplayDisableOnInteraction: true,
                    breakpoints: {
                        768: {
                            slidesPerView: 1,
                            spaceBetween: 1
                        },
                        1200: {
                            slidesPerView: 2,
                            spaceBetween: 20
                        },
                        3E3: {
                            slidesPerView: 3,
                            spaceBetween: 50
                        }
                    },
                    onClick: function (sw, e) {
                        sw.stopAutoplay(),
                            e.preventDefault()
                    }
                });
                setTimeout(function () {
                    $scope.mySwiperCardDestaque.destroyLoop();
                    if (loop)
                        $scope.mySwiperCardDestaque.createLoop()
                }, 500)
            }
        });
        $scope.mySwiperCardDestaque = new Swiper(".swiper-container-destaque", {
            observer: true,
            observeParents: true,
            loop: loop,
            pagination: ".swiper-pagination",
            paginationClickable: true,
            autoplay: $scope.time_auto_play_card_destaque,
            autoplayDisableOnInteraction: true,
            breakpoints: {
                768: {
                    slidesPerView: 1,
                    spaceBetween: 1
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                3E3: {
                    slidesPerView: 3,
                    spaceBetween: 50
                }
            },
            onClick: function (sw, e) {
                sw.stopAutoplay(),
                    e.preventDefault()
            }
        });
        setTimeout(function () {
            if (typeof $scope.mySwiperCardDestaque.destroyLoop == "function") {
                $scope.mySwiperCardDestaque.destroyLoop();
                if (loop && typeof $scope.mySwiperCardDestaque.createLoop == "function")
                    $scope.mySwiperCardDestaque.createLoop()
            }
        }, 500)
    }
        ;
    $scope.blockExecute = function (x, y, killValue) {
        if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
            return $scope.execute(x, y, killValue)
    }
        ;
    $scope.blockNewExecute = function (config) {
        if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
            return $scope.executeNew(config)
    }
        ;
    $scope.blockNovaExecute = function (config) {
        if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
            return $scope.executeNova(config)
    }
        ;
    $scope.rotaNewExecute = function (config) {
        if ($scope.entradaPeloMenu == true)
            if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0 || $scope.novaDados.DADOS === undefined || $scope.novaDados.DADOS.length !== 0) {
                $scope.excecao = false;
                $scope.executeNew(config)
            }
        if ($scope.entradaPeloMenu == false)
            if ($scope.stateVar.router.stateProvider.$get().current.name == "psq_pagamentos") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.componenteAtual.chkLembrar = 0,
                        $scope.componenteAtual.filterLimitWithOutPayCall = 0,
                        $scope.filterLimitWithOutPay = "0",
                        $scope.filterLimit = "0",
                        $scope.executeNew(config)
            } else if ($scope.stateVar.router.stateProvider.$get().current.name == "psq_agenda_locacao") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.excecao = true,
                        $scope.executeNew(config)
            } else if ($scope.stateVar.router.stateProvider.$get().current.name == "psq_votacao") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.paramHeaders.chkFilterVoto = true,
                        $scope.excecao = true,
                        $scope.executeNew(config)
            } else if ($scope.stateVar.router.stateProvider.$get().current.name == "psq_calendario")
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.executeNew(config)
    }
        ;
    $scope.rotaExecute = function (x, y, killValue) {
        if ($scope.entradaPeloMenu == true)
            if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0) {
                $scope.excecao = false;
                $scope.execute(x, y, killValue)
            }
        if ($scope.entradaPeloMenu == false)
            if ($scope.qualComponente == "pagamento") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.paramHeaders.chkLembrar = 30,
                        $scope.paramHeaders.filterLimitWithOutPayCall = 60,
                        $scope.filterLimitWithOutPay = "60",
                        $scope.filterLimit = "30",
                        $scope.execute(x, y, killValue)
            } else if ($scope.qualComponente == "agendamento") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.excecao = true,
                        $scope.execute(x, y, killValue)
            } else if ($scope.qualComponente == "votacao") {
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.paramHeaders.chkFilterVoto = true,
                        $scope.excecao = true,
                        $scope.execute(x, y, killValue)
            } else if ($scope.qualComponente == "calendario")
                if ($scope.dados.DADOS === undefined || $scope.dados.DADOS.length !== 0)
                    return $scope.execute(x, y, killValue)
    }
        ;
    $scope.hover_mobile = function () {
        $(window).scroll(function () {
            $(".hover_mobile").css("display", "none")
        });
        $(".father_hover_mobile").mouseenter(function () {
            $(".hover_mobile").css("display", "block")
        });
        $(".father_hover_mobile").click(function () {
            $(".hover_mobile").css("display", "block")
        })
    }
        ;
    $scope.btn_prime_center = function () {
        $(".btn_prime_center").focus(function (e) {
            $(".box_icon_camera_center, .box_icon_cameraOff_center").toggleClass("box_icon_cameraOff_center box_icon_cameraOn_center");
            $(".btn_prime_center, .border_btn_prime_center_off").toggleClass("border_btn_prime_center_off border_btn_prime_center_on")
        });
        $(".btn_prime_center").blur(function () {
            $(".box_icon_camera_center").removeClass("box_icon_cameraOn_center");
            $(".box_icon_camera_center").addClass("box_icon_cameraOff_center");
            $(".btn_prime_center").removeClass("border_btn_prime_center_on");
            $(".btn_prime_center").addClass("border_btn_prime_center_off")
        })
    }
        ;
    $scope.reweite_toggle = function () {
        $(function () {
            var $win = $(window);
            var $box = $(".btn_prime_center");
            $win.on("click.Bst", function (event) {
                if ($box.has(event.target).length == 0 && !$box.is(event.target)) {
                    $(".box_icon_camera_center").removeClass("box_icon_cameraOn_center");
                    $(".box_icon_camera_center").addClass("box_icon_cameraOff_center");
                    $(".btn_prime_center").removeClass("border_btn_prime_center_on");
                    $(".btn_prime_center").addClass("border_btn_prime_center_off")
                } else {
                    $(".box_icon_camera_center, .box_icon_cameraOff_center").toggleClass("box_icon_cameraOff_center box_icon_cameraOn_center");
                    $(".btn_prime_center, .border_btn_prime_center_off").toggleClass("border_btn_prime_center_off border_btn_prime_center_on")
                }
            })
        })
    }
        ;
    $scope.deixarDeVer = function () {
        if (angular.element("#deixar_de_ver").val() == "false") {
            angular.element("#deixar_de_ver").attr("value", "true");
            $scope.cfCheckBox = true
        } else {
            angular.element("#deixar_de_ver").attr("value", "false");
            $scope.cfCheckBox = false
        }
    }
        ;
    $scope.enviar_deixarDeVer = function (txtAcao) {
        $scope.formData.txtAcao = txtAcao;
        $scope.formAjax()
    }
        ;
    $scope.paramSend = function (ID, INDEX, ONDE) {
        $scope.ID_CARD = ID;
        $scope.INDEX_CARD = INDEX;
        $scope.ONDE_CARD = ONDE
    }
        ;
    $scope.change_left = function (elem) {
        $scope.prev_card();
        $scope.formData.txtAcao = 7;
        $scope.formAjax();
        $scope.formData.selecionado = 0;
        $scope.formData.mes_ano_choose = elem
    }
        ;
    $scope.change_right = function (elem) {
        $scope.next_card();
        $scope.txtAcao = 7;
        $scope.execute();
        $scope.formData.selecionado = 1;
        $scope.formData.mes_ano_choose = elem
    }
        ;
    $scope.change_year = function (elem) {
        $scope.formData.txtAcao = 8;
        $scope.paramHeaders.mes_ano_choose = "";
        $scope.formData.txtAno = elem;
        $scope.formAjax()
    }
        ;
    $scope.change_month = function (elem) {
        $scope.formData.txtAcao = 7;
        $scope.formData.mes_ano_choose = elem;
        $scope.formData.selecionado = 2;
        $scope.formAjax()
    }
        ;
    $scope.modalVoto = {};
    $scope.modal = function (elem) {
        $scope.modalData = elem
    }
        ;
    $scope.modal_card = function (elem, clickedSlide) {
        $scope.paramHeaders.modalData_card = {};
        $scope.paramHeaders.modalData_card = elem[clickedSlide.id]
    }
        ;
    $scope.modal_calendar = function (elem, id) {
        $scope.paramHeaders.modalDetalhamentoCalendar = {};
        $scope.paramHeaders.modalDetalhamentoCalendarId = {};
        $scope.paramHeaders.modalDetalhamentoCalendar = elem;
        $scope.paramHeaders.modalDetalhamentoCalendarId = id
    }
        ;
    $scope.modal_acesso_porteiro_qr_code = function () {
        if ($scope.dados.DADOS_QR_CODE.length > 0) {
            $scope.paramHeaders.unidade_ou_portaria = "";
            if ($scope.dados.DADOS_QR_CODE[0].BRC == "BRC1")
                if ($scope.dados.DADOS_QR_CODE[0].QTD_ENTRADAS == 0) {
                    $scope.paramHeaders.ja_foi_dada_entrada = false;
                    $scope.paramHeaders.unidade_ou_portaria = "unidade"
                } else
                    $scope.paramHeaders.ja_foi_dada_entrada = true;
            else if ($scope.dados.DADOS_QR_CODE[0].BRC == "BRC2")
                $scope.paramHeaders.ja_foi_dada_entrada = true;
            var elem = $scope.dados.DADOS_QR_CODE;
            $scope.paramHeaders.dados_modal_qr_code = {};
            $scope.paramHeaders.dados_modal_qr_code = elem;
            $scope.paramHeaders.VISITANTE_QRCODE = $scope.paramHeaders.dados_modal_qr_code[0].VISITANTE;
            $scope.paramHeaders.NOME_SOLICITANTE_QRCODE = $scope.paramHeaders.dados_modal_qr_code[0].NOME_SOLICITANTE;
            $scope.openFirstCollapse("configOpenCollapse");
            angular.element("#modal_pessoa_qr_code").modal("show")
        }
    }
        ;
    $scope.modal_acesso_porteiro_qr_code_preview = function () {
        $scope.componenteAtual.fecharPreviewCam();
        if ($scope.dados.DADOS_QR_CODE.length > 0) {
            $scope.paramHeaders.unidade_ou_portaria = "";
            if ($scope.dados.DADOS_QR_CODE[0].BRC == "BRC1")
                if ($scope.dados.DADOS_QR_CODE[0].QTD_ENTRADAS == 0) {
                    $scope.paramHeaders.ja_foi_dada_entrada = false;
                    $scope.paramHeaders.unidade_ou_portaria = "unidade"
                } else
                    $scope.paramHeaders.ja_foi_dada_entrada = true;
            else if ($scope.dados.DADOS_QR_CODE[0].BRC == "BRC2")
                $scope.paramHeaders.ja_foi_dada_entrada = true;
            var elem = $scope.dados.DADOS_QR_CODE;
            $scope.paramHeaders.dados_modal_qr_code = {};
            $scope.paramHeaders.dados_modal_qr_code = elem;
            $scope.paramHeaders.VISITANTE_QRCODE = $scope.paramHeaders.dados_modal_qr_code[0].VISITANTE;
            $scope.paramHeaders.NOME_SOLICITANTE_QRCODE = $scope.paramHeaders.dados_modal_qr_code[0].NOME_SOLICITANTE;
            $scope.openFirstCollapse("configOpenCollapse");
            angular.element("#modal_pessoa_qr_code").modal("show")
        }
    }
        ;
    $scope.modal_agenda_visitante_compartilhar_qrcode = function () {
        angular.element("#modalComplementoInfoConvite").modal("hide");
        var elem = $scope.dados.CONVITE;
        var elem_enviar_convite = $scope.dados.INFO_CONVITE_COMPARTILHAR_QR_CODE[0];
        $scope.formData.rdbGenero1 = false;
        $scope.formData.rdbGenero2 = false;
        $scope.formData.RG_VISITANTE = "";
        $scope.formData.EMISSOR_VISITANTE = "";
        if (typeof $scope.dado == "undefined")
            $scope.dado = {};
        $scope.paramHeaders.photo_modal_FILELINK = elem;
        $scope.formData.txtEmailVisitante = elem_enviar_convite.MOROTISTA_ACESSO_PESSOA;
        $scope.paramHeaders.photo_modal_ID_VISITANTE = elem_enviar_convite.VIS_ID;
        $scope.paramHeaders.photo_modal_ID_APE = elem_enviar_convite.APE_ID;
        $scope.paramHeaders.APE_ID = elem_enviar_convite.APE_ID;
        $scope.paramHeaders.VIS_ID = elem_enviar_convite.VIS_ID;
        $scope.componenteAtual.panel3.ID_VISITA = elem_enviar_convite.ID_VISITA;
        $scope.formData.ID_VISITA = elem_enviar_convite.ID_VISITA;
        $scope.componenteAtual.panel3.ID_ACESSO_PESSOA = elem_enviar_convite.ID_ACESSO_PESSOA;
        $scope.paramHeaders.componente_para_envio = 1;
        $scope.photo_modal()
    }
        ;
    $scope.changeModalConviteOuEnvio = function (elem) {
        var elem = elem;
        if (elem.FILELINK == "") {
            if ($scope.paramHeaders.CLG_BLOQUEIA_CONVITE == 1)
                return [$scope.formData.txtAcao = 19, $scope.formAjax()];
            $scope.formData.ID_RECURSO = $scope.componenteAtual.panel3.ID_RECURSO;
            $scope.formData.ID_AGENDA_CONVIDADO = $scope.componenteAtual.panel3.ID_AGENDA_CONVIDADO;
            if (elem.ID_ACESSO_PESSOA !== "")
                if (elem.ID_VISITA !== "") {
                    $scope.ID_VISITA = elem.ID_VISITA;
                    $scope.formData.ID_ACESSO_PESSOA = elem.ID_ACESSO_PESSOA;
                    $scope.formData.NOME_VISITANTE = elem.NOME_CONVIDADO;
                    elem.GENERO == 1 ? $scope.formData.rdbGenero1 = true : $scope.formData.rdbGenero1 = false;
                    elem.GENERO == 2 ? $scope.formData.rdbGenero2 = true : $scope.formData.rdbGenero2 = false;
                    $scope.formData.RG_VISITANTE = elem.RG_PESSOA_ACESSO;
                    $scope.formData.EMISSOR_VISITANTE = elem.RG_EMISSOR;
                    $scope.formData.EMAIL_VISITANTE = elem.PESSOA_MOTORISTA;
                    $scope.formData.OBSERVACAO_VISITANTE = elem.OBSERVACAO;
                    $scope.paramHeaders.ID_AGENDA_CONVIDADO = elem.ID_AGENDA_CONVIDADO;
                    $scope.paramHeaders.ID_RESERVA = elem.ID_RESERVA;
                    $scope.formData.ID_RESERVA = elem.ID_RESERVA;
                    $scope.paramHeaders.existe_vis_id = false;
                    angular.element("#modalComplementoInfoConvite").modal("show")
                } else {
                    $scope.formData.ID_RECURSO = $scope.componenteAtual.panel3.ID_RECURSO;
                    $scope.formData.ID_PESSOA_EXISTENTE = elem.ID_ACESSO_PESSOA;
                    $scope.formData.txtAcao = 14;
                    $scope.formAjax(null, "convidado_existente_acesso_pessoa")
                }
            else {
                $scope.paramHeaders.show_form = false;
                $scope.formData.NOME_VISITANTE = elem.NOME_CONVIDADO.substring("1");
                $scope.formData.RG_VISITANTE = parseInt(elem.IDENTIFICACAO.substring("1"));
                $scope.paramHeaders.ID_CONVIDADO = elem.ID_CONVIDADO;
                $scope.paramHeaders.ID_RESERVA = elem.ID_RESERVA;
                $scope.paramHeaders.ID_AGENDA_CONVIDADO = elem.ID_AGENDA_CONVIDADO;
                $scope.paramHeaders.existe_vis_id = false;
                $scope.formData.EMAIL_VISITANTE = "";
                angular.element("#modalComplementoInfoConvite").modal("show")
            }
        } else {
            $scope.formData.ID_RECURSO = $scope.componenteAtual.panel3.ID_RECURSO;
            $scope.formData.ID_AGENDA_CONVIDADO = $scope.componenteAtual.panel3.ID_AGENDA_CONVIDADO;
            $scope.formData.ID_VISITA = elem.ID_VISITA;
            $scope.dados.ALERTA.MENSAGEM = "success";
            $scope.dados.CONTROLE.MENSAGEM = "success";
            $scope.paramHeaders.photo_modal_FILELINK = elem.FILELINK;
            $scope.formData.txtEmailVisitante = elem.PESSOA_MOTORISTA;
            $scope.paramHeaders.photo_modal_ID_VISITANTE = elem.ID_VISITA;
            $scope.paramHeaders.photo_modal_ID_APE = elem.ID_ACESSO_PESSOA;
            $scope.paramHeaders.componente_para_envio = 1;
            $scope.photo_modal()
        }
    }
        ;
    $scope.convidado_existente_acesso_pessoa = function () {
        if ($scope.dados.INFO_EXISTENTE != "" && typeof $scope.dados.INFO_EXISTENTE !== "undefined") {
            var JSON_INFO_EXISTENTE = $scope.dados.INFO_EXISTENTE[0];
            $scope.formData.NOME_VISITANTE = JSON_INFO_EXISTENTE.VISITANTE;
            JSON_INFO_EXISTENTE.GENERO == 1 ? $scope.formData.rdbGenero1 = true : $scope.formData.rdbGenero1 = false;
            JSON_INFO_EXISTENTE.GENERO == 2 ? $scope.formData.rdbGenero2 = true : $scope.formData.rdbGenero2 = false;
            $scope.formData.RG_VISITANTE = JSON_INFO_EXISTENTE.RG;
            $scope.formData.EMISSOR_VISITANTE = JSON_INFO_EXISTENTE.RG_EMISSOR;
            $scope.formData.EMAIL_VISITANTE = JSON_INFO_EXISTENTE.MOTORISTA;
            $scope.paramHeaders.CHKNOTIFICACAO_VISITANTE = 1;
            $scope.formData.OBSERVACAO_VISITANTE = "";
            angular.element("#modalComplementoInfoConvite").modal("show")
        }
    }
        ;
    $scope.acao_enviar_convite = function () {
        switch ($scope.paramHeaders.componente_para_envio) {
            case 0:
                envio_mail_visitante();
                break;
            case 1:
                envio_mail_agenda();
                break;
            default:
                break
        }
        function envio_mail_visitante() {
            $scope.formData.txtAcao = 9;
            $scope.formData.lol = $scope.paramHeaders.photo_modal_ID_VISITANTE;
            $scope.formData.txtEmailVisitante;
            $scope.formData.condicional_modal_front_ou_back = 0;
            $scope.formAjax()
        }
        function envio_mail_agenda() {
            $scope.formData.txtAcao = 15;
            $scope.formData.AppMobile = AppMobile;
            $scope.formData.ARC_ID = $scope.paramHeaders.ARC_ID;
            $scope.formData.VIS_ID = $scope.paramHeaders.VIS_ID;
            $scope.formData.APE_ID = $scope.paramHeaders.APE_ID;
            $scope.formData.show_modal_back = true;
            $scope.formData.DT_INICIO_EVENTO = $scope.paramHeaders.DT_INICIO_EVENTO;
            $scope.formData.INICIO_EVENTO = $scope.paramHeaders.INICIO_EVENTO;
            $scope.formData.FIM_EVENTO = $scope.paramHeaders.FIM_EVENTO;
            $scope.formData.EMAIL_VISITANTE = $scope.formData.txtEmailVisitante;
            $scope.formAjax()
        }
    }
        ;
    $scope.acao_escolher_tema = function (tema) {
        switch ($scope.paramHeaders.componente_para_envio) {
            case 0:
                escolher_tema_visitante();
                break;
            case 1:
                escolher_tema_agenda();
                break;
            default:
                break
        }
        function escolher_tema_visitante() {
            $scope.paramHeaders.temaSelecionado = tema.idx;
            $scope.formData.txtAcao = 11;
            $scope.formData.vis_id = $scope.paramHeaders.photo_modal_ID_VISITANTE;
            $scope.formData.ape_id = $scope.paramHeaders.photo_modal_ID_APE;
            $scope.formData.id_tema_convite = tema.idx;
            $scope.formAjax(null, "novoTemaParaConvite")
        }
        function escolher_tema_agenda() {
            $scope.paramHeaders.temaSelecionado = tema.idx;
            $scope.paramHeaders.conviteAlterado = true;
            $scope.formData.txtAcao = 17;
            $scope.paramHeaders.photo_modal_MODELO_TEMA = tema.idx;
            $scope.paramHeaders.ARE_TEMA_CONVITE = tema.idx;
            $scope.componenteAtual.panel3.TEMA_CONVITE = tema.idx;
            $scope.formData.VIS_ID = $scope.paramHeaders.photo_modal_ID_VISITANTE;
            $scope.formData.id_tema_convite = tema.idx;
            $scope.formAjax(null, "novoTemaParaConvite")
        }
    }
        ;
    $scope.settingModalAcessoPessoa = function () {
        angular.element("#modal_pessoa_qr_code").on("show.bs.modal", function () {
            $scope.paramHeaders.dados_modal_qr_code = $scope.dados.DADOS_QR_CODE
        })
    }
        ;
    $scope.filterLimitCall = function (i, y) {
        if (i == "30" && y == "0") {
            $scope.filterLimit = "30";
            $scope.filterLimitWithOutPay = "0"
        } else if (i == "30" && y == "60") {
            $scope.filterLimit = "30";
            $scope.filterLimitWithOutPay = "60"
        } else if (i == "0" && y == "0") {
            $scope.filterLimit = "0";
            $scope.filterLimitWithOutPay = "0"
        } else if (i == "0" && y == "60") {
            $scope.filterLimit = "0";
            $scope.filterLimitWithOutPay = "60"
        }
        $timeout(function () {
            $scope.dados.limpezaDados();
            var items = "";
            $scope.items = [];
            $scope.start_count = 1;
            $scope.end_count = 5;
            $scope.execute(1, 10)
        }, 700)
    }
        ;
    $scope.filterLimitWithOutPayCall = function (i, y) {
        if (i == "60" && y == "0") {
            $scope.filterLimitWithOutPay = "60";
            $scope.filterLimit = "0"
        } else if (i == "60" && y == "30") {
            $scope.filterLimitWithOutPay = "60";
            $scope.filterLimit = "30"
        } else if (i == "0" && y == "0") {
            $scope.filterLimitWithOutPay = "0";
            $scope.filterLimit = "0"
        } else if (i == "0" && y == "30") {
            $scope.filterLimitWithOutPay = "0";
            $scope.filterLimit = "30"
        }
        $timeout(function () {
            $scope.dados = {};
            var items = "";
            $scope.items = [];
            $scope.start_count = 1;
            $scope.end_count = 5;
            $scope.execute(1, 10)
        }, 700)
    }
        ;
    $scope.filterLimitCallVoto = function (i) {
        if (i == true) {
            $scope.excecao = true;
            $scope.qualComponente = "votacao";
            $scope.entradaPeloMenu = false
        } else if (i == false) {
            $scope.excecao = false;
            $scope.qualComponente = null;
            $scope.entradaPeloMenu = true
        }
        $timeout(function () {
            $scope.dados = {};
            var items = "";
            $scope.items = [];
            $scope.start_count = 1;
            $scope.end_count = 5;
            $scope.execute(1, 10)
        }, 700)
    }
        ;
    $scope.errRet = function (i, error = {
        message: "Ocorreu um error na aplicação não tratado...",
        stack: ""
    }) {
        $scope.reload = i;
        if ($scope.reload === true) {
            console.log(`temos o error aqui`, error);
            $scope.promptReload = false
        } else {
            $scope.dados.CONTROLE.TIPO_MENSAGEM = "danger";
            $scope.dados.CONTROLE.STATUS = 0;
            $scope.dados.CONTROLE.REDIRECIONA = 1;
            $scope.busy = false;
            $scope.promptReload = true;
            $scope.hideLoaderMain = true;
            $scope.dados.CONTROLE.RESPOSTA = "Ocorreu um problema de conexão com a internet!";
            $scope.alertShowAll = false;
            $scope.modalAlertShow = true;
            $scope.infinite_scroll_kill = true
        }
    }
        ;
    $scope.errRetInt = function (responseError) {
        if (typeof responseError.status === undefined || typeof responseError.status == "undefined" || responseError.status === null)
            responseError.status = 0;
        $scope.dados = {
            CONTROLE: {
                TIPO_MENSAGEM: "danger",
                STATUS: 0,
                REDIRECIONA: 0,
                RESPOSTA: "Ocorreu um problema de conexão com a internet ou mesmo sua conexão pode estar muito lenta! Tente novamente, caso não obtenha sucesso retorne mais tarde ou entre em contato direto com a administração. (" + responseError.status.toString() + ")"
            }
        };
        if (responseError.status >= 500)
            $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração! (" + responseError.status.toString() + ")";
        $scope.busy = false;
        $scope.promptReload = true;
        $scope.alertShowAll = false;
        $scope.modalAlertShow = true;
        $scope.infinite_scroll_kill = true;
        $scope.hideLoaderMain = true
    }
        ;
    $scope.FormShow = function (c) {
        $scope.formSignUP = c
    }
        ;
    $scope.changeCollapse = function (c) {
        $scope.formSignUP = c
    }
        ;
    $scope.redirectsTo = function (ID, index, onde) {
        switch (onde) {
            case 0:
                servicoPagamento();
                break;
            case 1:
                servicoAgendamento();
                break;
            case 2:
                servicoVotacao();
                break;
            case 3:
                if (1 == 0)
                    servicoOcorrenciaCondomino();
                break;
            case 4:
                if (1 == 0)
                    servicoCorrespondenciaAdm();
                break;
            case 5:
                if (1 == 0)
                    servicoConsumoLeitura();
                break;
            case 6:
                if (1 == 0)
                    servicoOcorrenciaAdm();
                break;
            case 7:
                servicoOcorrenciaCondominoMsnPush();
                break;
            case 8:
                servicoPagamentoCondominoMsnPush();
                break;
            case 9:
                servicoComunicadoCond();
                break;
            default:
                break
        }
        function servicoPagamento() {
            $scope.componenteAtual.terminouCarregar = true
        }
        function servicoAgendamento() {
            $scope.infinite_scroll_kill = true;
            setTimeout(() => {
                $scope.movePanel(3, 0, null, 0, 0);
                $scope.desbloqueiaForm(0, 0);
                if (ID != null) {
                    if ($scope.formData.AGR_ID === undefined)
                        $scope.formData.AGR_ID = {};
                    $scope.formData.AGR_ID[index] = ID;
                    $scope.formData.txtLinha = index;
                    $scope.formData.txtAcao = 5;
                    $scope.gotoBottom();
                    $scope.limpaCampos("dateRangeStart", $scope.formData, 1);
                    $scope.limpaCampos(index, $scope.formData.ADP_ID, 1);
                    $scope.limpaCampos(index, $scope.formData.txtOBS, 1);
                    $scope.limpaCampos(index, $scope.formData.chkTermo, 1);
                    $scope.limpaCampos(index, $scope.formData.chkListaEspera, 1);
                    $scope.limpaCampos(index, $scope.paramHeaders.IsVisible, 1);
                    $scope.limpaCampos(index, $scope.paramHeaders.IsTermo, 1);
                    $scope.formAjax()
                }
            }
                , 500)
        }
        function servicoVotacao() {
            $scope.componenteAtual.terminouCarregar = true;
            if (ID != null)
                $timeout(function () {
                    $("html,body").animate({
                        scrollTop: $("#d_" + ID).offset().top - 80
                    }, 1500),
                        $scope.ID_CARD = null
                }, 500)
        }
        function servicoOcorrenciaCondomino() {
            $scope.arq_foi_compartilhado = true;
            $scope.componenteAtual.mudarTela();
            $scope.componenteAtual.txtBrowse = [];
            $scope.movePanel(3, 0, null, 0, 0);
            $scope.componenteAtual.compile_popover();
            let arquivos = $scope.arquivosPastaTransferencia;
            let idx;
            $scope.importacao_arq_diretorio = false;
            $scope.entrada_componente_arq_diretorio = true;
            if ($scope.update_to_file.length > 4) {
                $scope.arq_foi_compartilhado = false;
                $scope.entrada_componente_arq_diretorio = false
            } else
                for (elem of $scope.update_to_file) {
                    idx = arquivos.findIndex((arq) => arq.name === elem && elem !== undefined);
                    if (idx !== -1)
                        $scope.componenteAtual.txtBrowse.push(arquivos[idx])
                }
            $scope.update_to_file = []
        }
        function servicoCorrespondenciaAdm() {
            $scope.arq_foi_compartilhado = true;
            $scope.componenteAtual.txtBrowse = [];
            $scope.importacao_arq_diretorio = false;
            let arquivos = $scope.arquivosPastaTransferencia;
            let idx;
            if ($scope.update_to_file.length > 4) {
                $scope.arq_foi_compartilhado = false;
                var mensagem = "warning";
                var notification = `<b>\n                                    Transferência não realizada.\n                                    <b><br>\n                                    Neste local só pode transferir até 4 fotos.`;
                $scope.mensagemDeExplicacaoEmModal(notification, mensagem)
            } else {
                for (elem of $scope.update_to_file) {
                    idx = arquivos.findIndex((arq) => arq.name === elem && elem !== undefined);
                    if (idx !== -1)
                        $scope.componenteAtual.txtBrowse.push(arquivos[idx])
                }
                let qtd_arq = "";
                if ($scope.componenteAtual.txtBrowse.length === 1)
                    qtd_arq = "uma foto em uma correspondência já existente com o conteúdo transferido.";
                else
                    qtd_arq = "algumas fotos em uma correspondência já existente com os conteúdos transferidos.";
                var mensagem = "success";
                var notification = `<b>\n                                    Correspondência administração\n                                    <b><br>\n                                        Para dar continuidade, por favor, escolha adicionar uma nova correspondência ou ${qtd_arq}`;
                $scope.mensagemDeExplicacaoEmModal(notification, mensagem)
            }
            $scope.update_to_file = []
        }
        function servicoConsumoLeitura() {
            $scope.arq_foi_compartilhado = true;
            $scope.componenteAtual.txtBrowse = [];
            let arquivos = $scope.arquivosPastaTransferencia;
            let idx;
            $scope.importacao_arq_diretorio = false;
            $scope.entrada_componente_arq_diretorio = true;
            if ($scope.update_to_file.length > 1) {
                $scope.arq_foi_compartilhado = false;
                $scope.entrada_componente_arq_diretorio = false;
                var mensagem = "warning";
                var notification = `<b>\n                                    Transferência não realizada.\n                                    <b><br>\n                                    Neste local só pode transferir até 1 foto.`;
                $scope.mensagemDeExplicacaoEmModal(notification, mensagem)
            } else {
                for (elem of $scope.update_to_file) {
                    idx = arquivos.findIndex((arq) => arq.name === elem && elem !== undefined);
                    if (idx !== -1)
                        $scope.componenteAtual.txtBrowse.push(arquivos[idx])
                }
                var mensagem = "success";
                var notification = "<b>\r\n                                        Consumo Leitura\r\n                                    <b><br>\r\n                                    Compartilhamento efetuado com sucesso. Escolha algum consumo que gostaria de efetuar a leitura e a sua foto se encontrará na tela.";
                $scope.mensagemDeExplicacaoEmModal(notification, mensagem)
            }
            $scope.update_to_file = []
        }
        function servicoOcorrenciaAdm() {
            $scope.arq_foi_compartilhado = true;
            $scope.componenteAtual.txtBrowse = [];
            $scope.importacao_arq_diretorio = false;
            $scope.entrada_componente_arq_diretorio = true;
            let arquivos = $scope.arquivosPastaTransferencia;
            let idx;
            if ($scope.update_to_file.length > 4) {
                $scope.arq_foi_compartilhado = false;
                $scope.entrada_componente_arq_diretorio = false;
                var mensagem = "warning";
                var notification = `<b>\n                                    Transferência não realizada.\n                                    <b><br>\n                                    Neste local só pode transferir até 4 fotos.`;
                $timeout(function () {
                    $scope.mensagemDeExplicacaoEmModal(notification, mensagem);
                    $scope.$apply()
                }, 1E3)
            } else {
                for (elem of $scope.update_to_file) {
                    idx = arquivos.findIndex((arq) => arq.name === elem && elem !== undefined);
                    if (idx !== -1)
                        $scope.componenteAtual.txtBrowse.push(arquivos[idx])
                }
                let qtd_arq = "";
                if ($scope.componenteAtual.txtBrowse.length === 1)
                    qtd_arq = "com o conteúdo transferido.";
                else
                    qtd_arq = "com os conteúdos transferidos.";
                var mensagem = "success";
                var notification = `<b>Ocorrência administração<b><br>Para dar continuidade, por favor, escolha uma ocorrência a ser respondida ${qtd_arq}`;
                $timeout(function () {
                    $scope.mensagemDeExplicacaoEmModal(notification, mensagem);
                    $scope.$apply()
                }, 1500)
            }
            $scope.update_to_file = []
        }
        function servicoOcorrenciaCondominoMsnPush() {
            setTimeout(() => {
                $scope.componenteAtual.acao_dentro_componente_ocorrencia_push(ID)
            }
                , 1E3)
        }
        function servicoPagamentoCondominoMsnPush() {
            setTimeout(() => {
                $scope.componenteAtual.acao_dentro_componente_pagamento_push(ID)
            }
                , 1E3)
        }
        function servicoComunicadoCond() {
            console.log(ID, "ID");
            console.log(index, "index");
            console.log(onde, "onde")
        }
        $scope.paramSend(null, null, null)
    }
        ;
    $scope.mensagemDeExplicacaoEmModal = function (text, mensagem) {
        angular.element("#modalResposta").modal("show");
        if ($scope.dados.ALERTA === undefined)
            $scope.dados.ALERTA = {};
        $scope.alertShowAll = true;
        $scope.dados.ALERTA.MODAL = "0";
        $scope.dados.ALERTA.MENSAGEM = mensagem;
        $scope.dados.ALERTA.RESPOSTA = "<h4>" + text + "<h4><br>\r\n                                        <div>\r\n                                            <button class='btn btn-dark' type='button' data-dismiss='modal' aria-hidden='true' onclick=''>\r\n                                            FECHAR\r\n                                            </button>\r\n                                        </div>"
    }
        ;
    $scope.valida_codigo_rastreio_regex = function (tp_pacote, cd_rastreio) {
        regex = /^[A-Za-z]{2}[0-9]{9}[A-Za-z]{2}$/g;
        function stringMatch() {
            if (cd_rastreio.length > 0 && cd_rastreio.match(regex) && (tp_pacote == 1 || tp_pacote == 4))
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 0];
            else if (cd_rastreio.length > 0 && cd_rastreio.match(regex) && (tp_pacote != 1 || tp_pacote != 4))
                return [$scope.paramHeaders.required = false, $scope.paramHeaders.mostra_esconde = 0];
            else if (cd_rastreio.length > 0 && !cd_rastreio.match(regex) && (tp_pacote == 1 || tp_pacote == 4))
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 1];
            else if (cd_rastreio.length > 0 && !cd_rastreio.match(regex) && (tp_pacote != 1 || tp_pacote != 4))
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 1];
            else
                return [$scope.paramHeaders.mostra_esconde = 0]
        }
        function numberMatch() {
            if (tp_pacote == 1 || tp_pacote == 4)
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 1];
            else
                return [$scope.paramHeaders.required = false, $scope.paramHeaders.mostra_esconde = 1]
        }
        function varZerada() {
            if (tp_pacote == 1 || tp_pacote == 4)
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 0];
            else
                return [$scope.paramHeaders.required = false, $scope.paramHeaders.mostra_esconde = 0]
        }
        if (cd_rastreio == "" || cd_rastreio == undefined || cd_rastreio == null)
            return varZerada();
        else if (typeof cd_rastreio === "string")
            return stringMatch();
        else if (typeof cd_rastreio === "number")
            return numberMatch();
        else
            return varZerada()
    }
        ;
    $scope.pushToFile = function (arq_selecionados) {
        let arquivos = $scope.arquivosPastaTransferencia;
        let idx;
        for (elem of $scope.update_to_file) {
            idx = arquivos.findIndex((arq) => arq.name === elem && elem !== undefined);
            if (idx !== -1)
                $scope.componenteAtual.txtBrowse.push(arquivos[idx])
        }
        if ($scope.stateVar.router.stateService.current.url === "psq_correspondencia_admin")
            $scope.componenteAtual.esmaecerMail();
        angular.element("#modal_diretorio_arquivos").modal("hide")
    }
        ;
    $scope.validacao_Regex = function (campo) {
        regex = /^[A-Za-z]{2}[0-9]{9}[A-Za-z]{2}$/g;
        function stringMatch() {
            if (campo.length > 0 && campo.match(regex))
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 0];
            else if (campo.length > 0 && !campo.match(regex))
                return [$scope.paramHeaders.required = false, $scope.paramHeaders.mostra_esconde = 1];
            else
                $timeout(function () {
                    return [$scope.paramHeaders.mostra_esconde = 0]
                }, 200)
        }
        function numberMatch() {
            if (campo == 1 || campo == 4)
                return [$scope.paramHeaders.required = true, $scope.paramHeaders.mostra_esconde = 0];
            else
                return [$scope.paramHeaders.required = false, $scope.paramHeaders.mostra_esconde = 0]
        }
        if (campo)
            if (typeof campo === "number")
                return numberMatch();
            else
                return stringMatch()
    }
        ;
    $scope.toggle_show_hide = function (show_hide) {
        if (show_hide == 1)
            return $scope.paramHeaders.chkPsq = 1;
        else
            return $scope.paramHeaders.chkPsq = 0
    }
        ;
    $scope.noScroll = function (i) {
        if ($scope.fimRegistros == false)
            $scope.infinite_scroll_kill = i
    }
        ;
    $scope.ReloadAll = function () {
        $scope.limparBiscoitos();
        if ($scope.AppMobile)
            if (device.platform == "iOS") {
                if (typeof plugins["cordova-plugin-wkwebview-clearcache"] !== "undefined") {
                    window.WkCacheClear({
                        domain: "www.brcondominio.com.br",
                        delete: ["assets"]
                    }, function () {
                        console.log("cache limpo.")
                    }, function (error) {
                        console.log("Erro limpeza de cache: ", error)
                    });
                    window.WkCacheClear({
                        domain: "brcondominio.com.br",
                        delete: ["assets"]
                    }, function () {
                        console.log("cache limpo.")
                    }, function (error) {
                        console.log("Erro limpeza de cache: ", error)
                    })
                }
            } else if (device.platform == "Android")
                if (typeof plugins["cordova-plugin-cache-clear"] !== "undefined")
                    window.CacheClear(function () {
                        console.log("cache limpo.")
                    }, function (error) {
                        console.log("Erro limpeza de cache: ", error)
                    });
        $scope.hideLoader = false;
        setTimeout(function () {
            $window.location = ($scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
        }, 500)
    }
        ;
    $scope.clipBoardCP = function (el) {
        $window.getSelection().removeAllRanges();
        var elCP = document.getElementById(el);
        var range = document.createRange();
        range.selectNode(elCP);
        $window.getSelection().addRange(range);
        $scope.alertShowv = false;
        $scope.alertShowh = false;
        if (el == "qrcode")
            $scope.alertShowh = true;
        else
            $scope.alertShowv = true;
        try {
            var successful = document.execCommand("copy");
            $scope.CP = successful ? true : false;
            $scope.CPmsg = successful ? "Cópia feita para a área de transferência" : "Não foi possível efetuar a cópia";
            $scope.alertShow = true;
            setTimeout(function () {
                scop.alertShow = false;
                rating();
                scop.$apply()
            }, 8E3)
        } catch (error) { }
        $window.getSelection().removeAllRanges()
    }
        ;
    $scope.checkBoxDina = function (chk, campo, index) {
        if ($scope.formData[campo] == undefined) {
            $scope.formData[campo] = {};
            $scope.formData[campo][index] = 1
        } else {
            $scope.formData[campo] = $scope.formData[campo];
            $scope.formData[campo][index] = 1
        }
        if ($scope.formData[chk][index] == true)
            $scope.formData[campo][index] = 0;
        else
            $scope.formData[campo][index] = 1
    }
        ;
    $scope.extractJson = function (chamada, campo) {
        return chamada.map((x) => x[campo])
    }
        ;
    $scope.bloqueiaForm = function (index) {
        var index = index;
        var disabled = "disabled_" + index;
        $scope[disabled] = true
    }
        ;
    $scope.desbloqueiaForm = function (index, opc) {
        if (opc == 0) {
            var index = index;
            var disabled = "disabled_" + index;
            $scope[disabled] = false
        } else if (opc == 1) {
            var index = index;
            for (i = 0; i < index; i++) {
                var disabled = "disabled_" + i;
                $scope[disabled] = false
            }
        }
    }
        ;
    $scope.limiteReserva = function (nome, reserva) {
        var reserva = reserva;
        var nome = nome;
        if (reserva === 1)
            $("select option").each(function () {
                $(this).html() == nome ? $(this).css("color", "red") : null
            });
        return nome
    }
        ;
    $scope.gotoBottom = function () {
        $("html, body").animate({
            scrollTop: 9999
        }, 500)
    }
        ;
    $scope.reset = function (form, opc) {
        if ($scope.count == 1 && opc == 1) {
            form.$setPristine();
            form.$setInvalid
        } else if (opc == 0)
            form.$setPristine()
    }
        ;
    $scope.limpaCampos = function (qtd, campo, opc, time) {
        $scope.campo = campo;
        if ($scope.campo != null || $scope.campo != undefined)
            if (opc == 0 || opc == null)
                for (var i = 0; i < qtd; i++)
                    delete $scope.campo[i];
            else if (opc == 1)
                if (time)
                    setTimeout(function () {
                        delete $scope.campo[qtd]
                    }, time);
                else
                    delete $scope.campo[qtd];
            else
                return "Error";
        else
            return false
    }
        ;
    $scope.cleanParamData = function (tipo, index, ...campos) {
        function delData() {
            if (index != null)
                angular.forEach(campos, function (campo) {
                    if (chamada !== undefined)
                        $scope[chamada][campo].splice(index, 1);
                    else
                        $scope[campo].splice(index, 1)
                });
            else
                angular.forEach(campos, function (campo) {
                    if ($scope[chamada] == undefined)
                        return false;
                    else if (chamada !== undefined)
                        delete $scope[chamada][campo];
                    else
                        delete $scope[campo]
                })
        }
        if (tipo === 0) {
            var chamada = "formData";
            return delData()
        }
        if (tipo === 1) {
            var chamada = "paramHeaders";
            return delData()
        }
        if (tipo === 2) {
            var chamada = function () {
                return
            }();
            return delData()
        }
    }
        ;
    $scope.resetValue = function (formCall) {
        var varName = formCall.replace(/\..+/, "");
        var campo = formCall.replace(/.+\./, "");
        if (formCall.replace(/.+\./, "") == "dateRangeStart")
            return $scope[varName][campo] = moment(new Date).format("DD/MM/YYYY HH:mm")
    }
        ;
    $scope.limpForm = function (form) {
        $timeout(function () {
            form.$rollbackViewValue();
            for (var i = 0; i < form.$$controls.length; i++) {
                var formCall = form.$$controls[i].$$attr.ngModel;
                delete $scope.formData[formCall.replace(/.+\./, "")];
                var name = form.$$controls[i].$name;
                $scope.resetValue(formCall);
                if (name != "")
                    materialNoFloat($("#" + name));
                if (form.$$controls[i].$$attr.$$ngfPrevValidFiles)
                    form.$$controls[i].$$attr.$$ngfPrevValidFiles = []
            }
            form.$setUntouched();
            form.$setPristine()
        }, 1200)
    }
        ;
    $scope.chartConfig = {
        onClick: function (e) {
            var elements = this.getElementAtEvent(e);
            if (elements && elements.length) {
                var segment = elements[0];
                this.update();
                if (elements.selectedIndex !== segment["_index"]) {
                    elements.selectedIndex = segment["_index"];
                    segment._model.outerRadius += 3;
                    segment._model.borderWidth = 3
                } else
                    elements.selectedIndex = null
            }
        },
        legend: {
            display: true,
            labels: {
                fontColor: "rgb(0,0,0)",
                padding: 20
            },
            position: "bottom"
        },
        animation: {
            duration: 2E3,
            animateScale: true,
            easing: "easeOutCirc"
        },
        responsiveAnimationDuration: 2E3,
        events: ["click"],
        title: {
            display: true,
            text: "Resultado da votação",
            fontColor: "rgb(0,0,0)"
        }
    };
    $scope.getNumber = function (num1, num2) {
        var array = [];
        num = num1 - num2;
        for (var i = 0; i < num; i++)
            array.push(i);
        return array
    }
        ;
    $scope.diferenca = function (num1, num2) {
        num = num1 - num2;
        return num
    }
        ;
    $scope.trocaRecurso = function (liga, pos) {
        if (liga == 0 && (pos == null || pos == undefined))
            $scope.primeiroRecurso = 0;
        else {
            $scope.primeiroRecurso = 1;
            $scope.pos = pos;
            return $scope.pos
        }
    }
        ;
    $scope.acaoCamposMedicao = function (qual, index) {
        switch (qual) {
            case 0:
                addNumber();
                break;
            case 1:
                minusNumber();
                break;
            case 2:
                formulamentoIncial();
                break;
            case 3:
                addCampo();
                break;
            case 4:
                minusCampo();
                break;
            case 5:
                addCorNumber();
                break;
            case 6:
                minusCorNumber();
                break;
            case 7:
                limpaCamposMedicao();
                break;
            default:
                try {
                    console.log(error)
                } catch (error) {
                    console.log(error)
                }
                break
        }
        function addNumber() {
            if ($scope.paramHeaders.ultimoDigito[index] == 9)
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = 0;
            else if ($scope.paramHeaders.ultimoDigito[index] == null)
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = 0;
            else
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = Number($scope.paramHeaders.ultimoDigito[index]) + 1;
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
        function minusNumber() {
            if ($scope.paramHeaders.ultimoDigito[index] == 0)
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = 9;
            else if ($scope.paramHeaders.ultimoDigito[index] == null)
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = 0;
            else
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index] = Number($scope.paramHeaders.ultimoDigito[index]) - 1;
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
        function formulamentoIncial() {
            $scope.paramHeaders.soma_subtracao = [];
            $scope.paramHeaders.ultimoDigito = [];
            for (let i = 0; i < $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS; i++)
                angular.element("#get_decimal_" + i).addClass("corDecimal")
        }
        function limpaCamposMedicao() {
            for (let i = 0; i < 10; i++) {
                $scope.paramHeaders.soma_subtracao[i] = null;
                $scope.paramHeaders.ultimoDigito[i] = null
            }
        }
        function addCampo() {
            var index = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS;
            $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS) + 1;
            if ($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS == 4)
                setTimeout(function () {
                    angular.element("#get_decimal_" + 3).addClass("corDecimal")
                }, 50);
            if ($scope.paramHeaders.ultimoDigito[index] !== undefined || null)
                $scope.paramHeaders.soma_subtracao[index] = $scope.paramHeaders.ultimoDigito[index];
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined || null)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
        function minusCampo() {
            var index = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS - 1;
            if ($scope.paramHeaders.soma_subtracao[index] !== undefined || null) {
                $scope.paramHeaders.ultimoDigito[index] = $scope.paramHeaders.soma_subtracao[index];
                delete $scope.paramHeaders.soma_subtracao[index]
            }
            $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS) - 1;
            if ($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS == 4 && $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS == 4) {
                $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS) - 1;
                angular.element("#get_decimal_" + $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS).removeClass("corDecimal")
            } else if ($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS == 3 && $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS == 3) {
                $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS) - 1;
                angular.element("#get_decimal_" + $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS).removeClass("corDecimal")
            }
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
        function addCorNumber() {
            angular.element("#get_decimal_" + index).addClass("corDecimal");
            $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS) + 1;
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
        function minusCorNumber() {
            index = index - 1;
            angular.element("#get_decimal_" + index).removeClass("corDecimal");
            $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS) - 1;
            if ($scope.dados.PROXIMA_UNIDADE[0] == undefined)
                var leitura_mes_anterior = 0;
            else
                var leitura_mes_anterior = $scope.dados.PROXIMA_UNIDADE[0].UCO_CONSUMO;
            $scope.atualiza_valor($scope.paramHeaders.ultimoDigito, leitura_mes_anterior)
        }
    }
        ;
    $scope.keySubParam = function (e, index) {
        e.target.select();
        if (e.which >= 48 && e.which <= 57) {
            e.preventDefault();
            valtmp = e.which - 48;
            $scope.paramHeaders.soma_subtracao[index] = String(valtmp);
            currentId = index;
            if (currentId == 0)
                currentId = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS - 1;
            else
                currentId = currentId - 1;
            document.getElementById("get_decimal_" + currentId).focus();
            return false
        } else if (e.keyCode >= 96 && e.keyCode <= 105) {
            e.preventDefault();
            valtmp = e.which - 96;
            $scope.paramHeaders.soma_subtracao[index] = String(valtmp);
            currentId = index;
            if (currentId == 0)
                currentId = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS - 1;
            else
                currentId = currentId - 1;
            document.getElementById("get_decimal_" + currentId).focus();
            return false
        } else if (e.keyCode == 46 || e.keyCode == 8)
            return $scope.paramHeaders.soma_subtracao[index] = null;
        else if (e.keyCode == 38)
            $scope.acaoCamposMedicao(0, index);
        else if (e.keyCode == 40)
            $scope.acaoCamposMedicao(1, index);
        else if (e.keyCode == 9 || e.keyCode == 116)
            ;
        else {
            e.preventDefault();
            return false
        }
    }
        ;
    $scope.reverseArray = function (array) {
        $scope.reverseIndex = [].concat(array);
        return $scope.reverseIndex.reverse()
    }
        ;
    $scope.paramHeaders.counterInputLeitura = 0;
    $scope.reverseArrayVar = function (array) {
        $scope.reverseIndex = [].concat(array);
        if ($scope.paramHeaders !== undefined) {
            if ($scope.paramHeaders.TPC_MEDIDOR_DIGITOS !== undefined && $scope.paramHeaders.counterInputLeitura == 0) {
                for (number in $scope.reverseIndex.reverse())
                    $scope.paramHeaders["campoNumber_" + number] = [];
                $scope.paramHeaders.txtBrowse = [];
                $scope.paramHeaders.counterInputLeitura = 1
            }
            if ($scope.paramHeaders.TPC_MEDIDOR_DECIMAIS !== undefined)
                for (i = 0; i < $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS; i++)
                    angular.element("div#get_decimal_" + i).addClass("corDecimal");
            return $scope.reverseIndex.reverse()
        }
    }
        ;
    $scope.atualiza_valor = function (txtMedida, leituraAnterior) {
        var totalDigito = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS);
        var decimalDigitos = Number($scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS);
        if (novArray == undefined)
            var novArray = [];
        novArray = txtMedida;
        $scope.var_base = 0;
        for (let i = 0; i < totalDigito; i++)
            if (novArray[i] == undefined)
                novArray[i] = null;
        var parametro = 0;
        for (let i = 0; i < totalDigito; i++)
            if (i > decimalDigitos - 1) {
                $scope.var_base += $scope.paramHeaders.ultimoDigito[i] * 10 ** parametro;
                parametro += 1
            }
        parametro = decimalDigitos;
        for (let i = 0; i < decimalDigitos; i++) {
            $scope.var_base += $scope.paramHeaders.ultimoDigito[i] / 10 ** parametro;
            parametro -= 1
        }
        if ($scope.var_base < 0)
            $scope.var_base = 0;
        $scope.paramHeaders.novArray_concat = $scope.var_base;
        $scope.paramHeaders.novArray_concat_virgula = String($scope.var_base.toFixed(decimalDigitos)).replace(".", ",");
        if (leituraAnterior == null || leituraAnterior == "")
            leituraAnterior = 0;
        if ($scope.paramHeaders.novArray_concat == null)
            $scope.paramHeaders.novArray_concat = "";
        val_1 = $scope.paramHeaders.novArray_concat;
        leituraAnterior = parseFloat(leituraAnterior);
        valor_para_multiplicar = parseFloat($scope.paramHeaders.tipo_consumo.TPC_VALOR_UNIDADE);
        if (valor_para_multiplicar == null || valor_para_multiplicar == "")
            valor_para_multiplicar = 0;
        if ($scope.paramHeaders.tipo_consumo.TPC_TIPO_CALCULO == 1) {
            var soma = (val_1 - leituraAnterior) * valor_para_multiplicar;
            $scope.paramHeaders.soma = parseFloat(String(soma).replace(/,/g, "."))
        } else {
            var soma = val_1 * valor_para_multiplicar;
            $scope.paramHeaders.soma = parseFloat(String(soma).replace(/,/g, "."))
        }
    }
        ;
    $scope.addCampo = function (qtd, index, tamanho, form) {
        $scope.count = $scope.count;
        if (tamanho == 1 && qtd > index && $scope.count == index + 1) {
            $scope.count = $scope.count + 1;
            if (index > 0 && $scope.count > 2)
                index = index - 1
        } else if (tamanho == 0 && qtd > index) {
            $scope.count = $scope.count - 1;
            form.$setPristine
        } else if (qtd == null,
            index == null,
            tamanho == null,
            form == null)
            $scope.count = $scope.count + 1
    }
        ;
    $scope.limpaForm = function (campo) {
        var tamanho = 0;
        for (i in $scope.formData[campo])
            if ($scope.formData[campo][i])
                tamanho += $scope.formData[campo][i].length;
        if (tamanho == 0)
            for (i in $scope.formData[campo])
                delete $scope.formData[campo][i]
    }
        ;
    $scope.fecharAlertDownload = function () {
        $("header.topbar").removeClass("down_template_download");
        $("body").removeClass("down_template_download")
    }
        ;
    $scope.downloadApp = function () {
        if (/ipad|iphone|ipod/i.test(window.navigator.userAgent))
            $window.open("https://itunes.apple.com/br/app/brcondominio/id1441227069?mt=8");
        else if (/Android/i.test(window.navigator.userAgent))
            $window.open("https://play.google.com/store/apps/details?id=br.com.brcondominio.app&pcampaignid=MKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1");
        else
            ;
    }
        ;
    $scope.minusCampo = function () {
        if ($scope.count > 1)
            $scope.count = $scope.count - 1
    }
        ;
    $scope.addCampo3 = function (campo, index, qtd) {
        if ($scope.formData[campo][index] != undefined && index + 1 == $scope.count && $scope.count < qtd)
            $scope.count += 1
    }
        ;
    $scope.minusCampo2 = function (campos, index, qtd) {
        final = false;
        for (campo in campos) {
            campo = campos[campo];
            if ($scope.formData[campo][$scope.count - 1] != "" || final)
                final = true;
            else
                final = false;
            delete $scope.formData[campo][index];
            let campoObj = {};
            let count = 0;
            for (elem in $scope.formData[campo]) {
                campoObj[count] = $scope.formData[campo][elem];
                materialDoFloat($("#" + campo + "_" + count))
            }
            $scope.formData[campo] = campoObj
        }
        if ($scope.paramHeaders.pesquisa_convidado != undefined)
            delete $scope.paramHeaders.pesquisa_convidado[index];
        delete $scope.formData.id_visitante_existe[index];
        let idObj = {};
        let count = 0;
        for (elem in $scope.formData.id_visitante_existe)
            if (typeof $scope.formData.id_visitante_existe[elem] !== "undefined") {
                idObj[count] = $scope.formData.id_visitante_existe[elem];
                count += 1
            }
        $scope.formData.id_visitante_existe = idObj;
        let novoObj = {};
        count = 0;
        for (elem in $scope.paramHeaders.pesquisa_convidado)
            if (typeof $scope.paramHeaders.pesquisa_convidado[elem] !== "undefined") {
                novoObj[count] = $scope.paramHeaders.pesquisa_convidado[elem];
                count += 1
            }
        $scope.paramHeaders.pesquisa_convidado = novoObj;
        if (Object.keys($scope.formData[campo]).length < qtd || !final)
            $scope.count -= 1
    }
        ;
    $scope.blockFormAjax = function (nome, idx) {
        if ($scope.dados[nome] == undefined) {
            $scope.ThisIndex = idx;
            return $scope.formAjax()
        }
    }
        ;
    $scope.blockFormAjaxII = function (nome, idx, campo) {
        if ($scope.dados[nome][idx][campo] != "")
            return $scope.formAjax()
    }
        ;
    $scope.random = function () {
        return Math.random()
    }
        ;
    $scope.extensaoArquivo = function (campo, index) {
        if (typeof campo === "undefined")
            return;
        var posicao = campo.lastIndexOf(".");
        if ($scope.paramHeaders.extensaoArquivo === undefined)
            $scope.paramHeaders.extensaoArquivo = new Array;
        $scope.paramHeaders.extensaoArquivo[index] = campo.substr(posicao);
        return $scope.paramHeaders.extensaoArquivo
    }
        ;
    $scope.cleanDados = function (campo = "") {
        $scope.entradaPeloMenu = true;
        $scope.paramHeaders.tela_inicial = false;
        $scope.filterLimitWithOutPay = "0";
        $scope.filterLimit = "0";
        Object.keys($scope.dados).forEach(function (key) {
            if (campo == key || campo.length == 0)
                delete $scope.dados[key]
        });
        if (campo.length == 0) {
            $scope.dados.CONTROLE = {};
            $scope.dados.CONTROLE.REDIRECIONA = 0;
            $scope.dados.CONTROLE.STATUS = 1
        }
    }
        ;
    $scope.recuperar_info_psq = function (entrada_saida, veiculo_ou_pessoa) {
        if (veiculo_ou_pessoa == "veiculo") {
            $scope.paramHeaders.txtBrowse = [];
            $scope.resetFotos();
            $scope.dados.CONSULTA_PLACA_PORTEIRO = "";
            $scope.dados.CONSULTA_PLACA_UNIDADE = "";
            $scope.dados.RETORNO_SAIDA = "";
            $scope.dados.FOTOS = "";
            $scope.formData.txtAcao = entrada_saida == "E" ? 1 : 5;
            if ($scope.paramHeaders.txtPlaca == "0") {
                info_psq__ = $scope.paramHeaders.placa;
                if (info_psq__ != undefined) {
                    $scope.paramHeaders.formulario_placa = info_psq__.substr(0, 3) + "-" + info_psq__.substr(3, 7);
                    $scope.formData.placa = info_psq__;
                    info_psq__.length > 6 ? $scope.formAjax() : ""
                }
            } else {
                info_psq__ = $scope.paramHeaders.outra_placa;
                if (info_psq__ != undefined) {
                    $scope.formData.outra_placa = info_psq__;
                    info_psq__.length > 5 ? $scope.formAjax() : ""
                }
            }
        } else if (veiculo_ou_pessoa == "pessoa") {
            $scope.dados.CONSULTA_RG_PORTARIA = "";
            $scope.dados.CONSULTA_RG_UNIDADE = "";
            $scope.dados.RETORNO_SAIDA_RG = "";
            $scope.paramHeaders.txtBrowse = [];
            $scope.resetFotos();
            $scope.dados.FOTOS = "";
            $scope.formData.RG_VISITANTE = $scope.paramHeaders.rg_visitante;
            $scope.formData.txtAcao = entrada_saida == "E" ? 9 : 13;
            $scope.paramHeaders.rg_visitante == undefined ? "" : $scope.formAjax()
        }
    }
        ;
    $scope.cleanAllDados = function (campo) {
        Object.keys($scope[campo]).forEach(function (key) {
            delete $scope[campo][key]
        })
    }
        ;
    $scope.cleanDadosUnico = function (campo, param = null) {
        if ($scope[campo] !== undefined && $scope[campo][param] !== undefined && param !== null)
            delete $scope[campo][param];
        if (param == null)
            delete $scope[campo]
    }
        ;
    $scope.cleanAllDadosParam = function (campo, param) {
        Object.keys($scope[campo]).forEach(function (key) {
            const n = param.length;
            if (key.substr(0, n) == param)
                delete $scope[campo][key]
        })
    }
        ;
    $scope.addAcaoFecharModalVisitante = function (id) {
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27) {
                $scope.items[id].ARE_TEMA_CONVITE = $scope.paramHeaders.temaSelecionado;
                setTimeout(function () {
                    $(document).on("keyup", null)
                }, 1500)
            }
        });
        document.getElementById("photo_modal_fechar").onclick = () => {
            $scope.items[id].ARE_TEMA_CONVITE = $scope.paramHeaders.temaSelecionado
        }
            ;
        document.getElementById("photo_modal_email_botao").onclick = () => {
            $scope.items[id].ARE_TEMA_CONVITE = $scope.paramHeaders.temaSelecionado
        }
            ;
        document.getElementById("photo_modal_fechar_confirmar").onclick = () => {
            $scope.items[id].ARE_TEMA_CONVITE = $scope.paramHeaders.temaSelecionado
        }
    }
        ;
    $scope.addAcaoFecharModalVisitanteExecute = function () {
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27) {
                reloadPrincipal();
                setTimeout(function () {
                    $(document).on("keyup", null)
                }, 1500)
            }
        });
        document.getElementById("photo_modal_fechar").onclick = () => {
            reloadPrincipal()
        }
            ;
        document.getElementById("photo_modal_email_botao").onclick = () => {
            reloadPrincipal()
        }
            ;
        document.getElementById("photo_modal_fechar_confirmar").onclick = () => {
            reloadPrincipal()
        }
    }
        ;
    $scope.novoTemaParaConvite = function () {
        function acaoMudanca() {
            $("#img_photo_modal").remove();
            $(".photo_modal").append("<div id='img_photo_modal' style='margin: auto;'>" + "<img src='" + RemoteURL + "inicio.cfm?instance=" + $scope.paramHeaders.photo_modal_FILELINK + "' style='padding: 10px 10px 105px 0'></img>" + "</div>")
        }
        if (typeof $scope.dados.CONVITE_TEMATICO !== "undefined") {
            $scope.paramHeaders.photo_modal_FILELINK = $scope.dados.CONVITE_TEMATICO;
            if ($scope.paramHeaders.componente_para_envio == 1)
                $scope.paramHeaders.convite_preview_FILELINK = $scope.dados.CONVITE_TEMATICO_PREVIEW;
            acaoMudanca()
        }
        if ($scope.dados.ATUALIZA_TEMA_RESERVA != undefined) {
            $scope.paramHeaders.ARE_TEMA_CONVITE = $scope.dados.ATUALIZA_TEMA_RESERVA[0].ARE_TEMA_CONVITE;
            $scope.componenteAtual.panel3.TEMA_CONVITE = $scope.dados.ATUALIZA_TEMA_RESERVA[0].ARE_TEMA_CONVITE;
            $scope.paramHeaders.temaSelecionado = $scope.dados.ATUALIZA_TEMA_RESERVA[0].ARE_TEMA_CONVITE;
            $scope.paramHeaders.TEMA_FESTA = $scope.dados.ATUALIZA_TEMA_RESERVA[0].TEMA_FESTA;
            $scope.componenteAtual.panel3.TEMA_FESTA = $scope.dados.ATUALIZA_TEMA_RESERVA[0].TEMA_FESTA
        }
    }
        ;
    $scope.toFile = function (file, index_arc, acao, ambiente_importacao) {
        switch (acao) {
            case 0:
                acao_selecionar_deselecionar_arquivo();
                break;
            case 1:
                acao_remover_arquivo();
                break;
            case 2:
                acao_remover_arquivos();
                break;
            case 3:
                acao_fechar_modal();
                break;
            default:
                break
        }
        function acao_selecionar_deselecionar_arquivo() {
            if ($scope.update_to_file == undefined)
                $scope.update_to_file = [];
            let qtdPermitida, quantPermitida, quantSobra;
            if (!$scope.importacao_arq_diretorio) {
                let tmpPermitida = $scope.lugares_redirecionar_diretorio_arq.find((config) => config.local == $scope.stateVar.router.stateProvider.$get().current.name);
                if (tmpPermitida)
                    qtdPermitida = $scope.lugares_redirecionar_diretorio_arq.find((config) => config.local == $scope.stateVar.router.stateProvider.$get().current.name).qtd_arq;
                quantPermitida = typeof $scope.componenteAtual.txtBrowse !== "undefined" ? qtdPermitida - $scope.componenteAtual.txtBrowse.length : file.qtd_arq;
                quantSobra = quantPermitida - $scope.countArrayWithoutUndefined($scope.update_to_file)
            }
            var idx = $scope.importacao_arq_diretorio ? $scope.arquivosPastaTransferencia.findIndex((arq) => arq.name === file.name) : $scope.filterFotosRegex($scope.arquivosPastaTransferencia).findIndex((arq) => arq.name === file.name);
            let idx2 = $scope.update_to_file.findIndex((arr) => arr === file.name);
            let idx3;
            let nomeId;
            if ($scope.importacao_arq_diretorio) {
                nomeId = ambiente_importacao ? "file_importacao_arq_diretorio_" : "file_arq_diretorio_";
                idx3 = $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, ambiente_importacao).findIndex((arq) => arq.name === file.name)
            } else {
                idx3 = idx;
                nomeId = "file_"
            }
            if (idx2 === -1) {
                if (quantPermitida === 0 || quantSobra === 0)
                    return;
                $scope.update_to_file[idx] = file.name;
                angular.element(document.getElementById(nomeId + idx3)).css({
                    "transform": "scale(1.15)",
                    "color": "#48b0f7"
                });
                angular.element(document.getElementById(nomeId + idx3).children).css({
                    "color": "#48b0f7"
                })
            } else {
                delete $scope.update_to_file[idx];
                angular.element(document.getElementById(nomeId + idx3)).css({
                    "transform": "",
                    "color": "#616a78"
                });
                angular.element(document.getElementById(nomeId + idx3).children).css({
                    "color": "#616a78"
                })
            }
        }
        function acao_remover_arquivo() {
            $scope.removeaFile(file)
        }
        function acao_remover_arquivos() {
            $scope.removeAllFiles()
        }
        function acao_fechar_modal() {
            angular.element("#modal_diretorio_arquivos").modal("hide");
            $("#modal_diretorio_arquivos").on("hidden.bs.modal", function () {
                if ($scope.importacao_arq_diretorio)
                    for (i in $scope.update_to_file) {
                        angular.element(document.getElementById("file_importacao_arq_diretorio_" + i)).css({
                            "transform": "",
                            "color": "#616a78"
                        });
                        angular.element(document.getElementById("file_importacao_arq_diretorio_" + i).children).css({
                            "color": "#616a78"
                        });
                        angular.element(document.getElementById("file_arq_diretorio_" + i)).css({
                            "transform": "",
                            "color": "#616a78"
                        });
                        angular.element(document.getElementById("file_arq_diretorio_" + i).children).css({
                            "color": "#616a78"
                        })
                    }
                else
                    for (i in $scope.update_to_file) {
                        angular.element(document.getElementById("file_" + i)).css({
                            "transform": "",
                            "color": "#616a78"
                        });
                        angular.element(document.getElementById("file_" + i).children).css({
                            "color": "#616a78"
                        })
                    }
                $("#modal_diretorio_arquivos").off("shown.bs.modal");
                $("#modal_diretorio_arquivos").off("hidden.bs.modal");
                $scope.update_to_file = [];
                $scope.importacao_arq_diretorio = false;
                $scope.$apply()
            })
        }
    }
        ;
    $scope.condicaoAmbientes = function (rotinha) {
        return typeof $scope.elemSidebar.find((elem) => elem.TAA_ROTA === rotinha) !== "undefined"
    }
        ;
    $scope.countArrayWithoutUndefined = function (lista) {
        let total = $scope.update_to_file.length;
        let countU = 0;
        for (let i = 0; i < total; i++)
            if ($scope.update_to_file[i] === undefined)
                countU++;
        return total - countU
    }
        ;
    $scope.achaArqModalTrans = function (permite) {
        if ($scope.update_to_file == undefined)
            $scope.update_to_file = [];
        if ($scope.countArrayWithoutUndefined($scope.update_to_file) === 0)
            return true;
        let re_arquivo = /.png$|.jpeg$|.jpg$|.gif$/;
        if (permite)
            return true;
        for (elem of $scope.update_to_file)
            if (elem !== undefined && !elem.toLowerCase().match(re_arquivo))
                return false;
        return true
    }
        ;
    $scope.novoTemaParaConvitePreview = function () {
        function acaoMudanca() {
            $("#img_photo_modal").remove();
            $(".photo_modal_preview").append("<div id='img_photo_modal' style='margin: auto;'>" + "<img src='" + RemoteURL + "inicio.cfm?instance=" + $scope.dados.CONVITE_TEMATICO_PREVIEW + "' style='padding: 10px 10px 105px 0'></img>" + "</div>")
        }
        if (typeof $scope.dados.CONVITE_TEMATICO !== "undefined") {
            $scope.paramHeaders.convite_preview_FILELINK = $scope.dados.CONVITE_TEMATICO_PREVIEW;
            if (typeof $scope.dados.ATUALIZA_TEMA_RESERVA !== "undefined") {
                $scope.paramHeaders.ARE_TEMA_CONVITE = $scope.dados.ATUALIZA_TEMA_RESERVA[0].ARE_TEMA_CONVITE;
                $scope.paramHeaders.temaSelecionado = $scope.dados.ATUALIZA_TEMA_RESERVA[0].ARE_TEMA_CONVITE;
                $scope.paramHeaders.TEMA_FESTA = $scope.dados.ATUALIZA_TEMA_RESERVA[0].TEMA_FESTA;
                $scope.componenteAtual.panel3.TEMA_FESTA = $scope.dados.ATUALIZA_TEMA_RESERVA[0].TEMA_FESTA
            }
            acaoMudanca()
        }
    }
        ;
    $scope.JsonVsFred = [{
        name: "teste.docx",
        lastModifiedDate: Date(),
        nativeURL: RemoteURL + "images/convite/convite_0001_festa_adulto.png",
        size: 2342,
        NOME_ARQUIVO: "1111111113testdddddddaaaa.docx",
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    }, {
        name: "teste.pdf",
        lastModifiedDate: Date(),
        nativeURL: RemoteURL + "images/convite/convite_0001_festa_adulto.png",
        size: 2342,
        NOME_ARQUIVO: "33333333333teste.pdf",
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    }, {
        name: "teste.jpg",
        lastModifiedDate: Date(),
        nativeURL: "images/gallery/predio03.jpg",
        size: 2342,
        NOME_ARQUIVO: "777777777teste.jpg",
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    }, {
        name: "teste.odt",
        lastModifiedDate: Date(),
        nativeURL: RemoteURL + "images/convite/convite_0001_festa_adulto.png",
        size: 2342,
        NOME_ARQUIVO: "23123123teste.odt",
        type: "application/vnd.oasis.opendocument.text"
    }];
    $scope.tema_convite = [{
        idx: 0,
        nome: "Padrão",
        src: RemoteURL + "images/convite/convite_padrao_sample.png",
        tema: "padrao",
        style: "object-position: -146px -114px"
    }, {
        idx: 1,
        nome: "Festa",
        src: RemoteURL + "images/convite/convite_festa_adulto_sample.png",
        tema: "festa_adulto",
        style: "object-position: -146px -114px"
    }, {
        idx: 2,
        nome: "Festa infantil",
        src: RemoteURL + "images/convite/convite_festa_crianca_sample.png",
        tema: "festa_crianca",
        style: "object-position: -133px -72px"
    }, {
        idx: 3,
        nome: "Festa de halloween",
        src: RemoteURL + "images/convite/convite_halloween_sample.png",
        tema: "halloween",
        style: "object-position: -135px -36px"
    }, {
        idx: 4,
        nome: "Festa junina",
        src: RemoteURL + "images/convite/convite_festa_junina_sample.png",
        tema: "festa_junina",
        style: "object-position: -127px -88px"
    }, {
        idx: 5,
        nome: "Festa natalina",
        src: RemoteURL + "images/convite/convite_natal_sample.png",
        tema: "natal",
        style: "object-position: -146px -114px"
    }, {
        idx: 6,
        nome: "Festa de Bebê",
        src: RemoteURL + "images/convite/convite_festa_bebe_sample.png",
        tema: "festa_bebe",
        style: "object-position: -146px -114px"
    }];
    $scope.info_como_import_arq = [{
        idx: 0,
        S_O: "Android",
        info: "Pressione o arquivo que gostaria de compartilhar e em seguida clique no ícone \r\n                  <i class='fas fa-share-alt-square' style='font-size: 16px'></i> no canto superior direto. \r\n                  Este exemplo é pelo WhatsApp, mas o mesmo pode ser feito em outros aplicativos como: Email, \r\n                  Navegadores e quaisquer outros aplicativos que permitam exportar fotos e arquivos de documentos.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_1.jpg"
    }, {
        idx: 1,
        S_O: "iOS",
        info: "Pressione o arquivo que gostaria de compartilhar e em seguida clique no ícone \r\n                  <div style='width: 13pt; height: 14pt; display: inline-block; background-color: #4a4a4a; \r\n                  padding: 2.5px 3px 0px 3px; border-radius: 3px;'><i class='svg_share_ios_black'></i></div> \r\n                  no canto inferior direto. Este exemplo é pelo WhatsApp, mas o mesmo pode ser feito em outros \r\n                  aplicativos como: Email, Navegadores e quaisquer outros aplicativos que permitam exportar \r\n                  fotos e arquivos de documentos.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_2.jpg"
    }, {
        idx: 2,
        S_O: "iOS",
        info: "Em seguida, clique em Encaminhar",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_3.jpg"
    }, {
        idx: 3,
        S_O: "Android",
        info: "Em seguida, clique em Compartilhar",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_4.jpg"
    }, {
        idx: 4,
        S_O: "Android",
        info: "Procure o ícone do BRCondomínio para proseguir com o compartilhamento.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_5.jpg"
    }, {
        idx: 5,
        S_O: "iOS",
        info: "Procure o ícone do BRCondomínio para proseguir com o compartilhamento.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_6.jpg"
    }, {
        idx: 7,
        S_O: "Android",
        info: "Pronto, o App será aberto, você receberá uma confirmação do que foi enviado e poderá utilizar\r\n                   em telas como Ocorrências, cadastramento de documentos entre outras.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_8.jpg"
    }, {
        idx: 8,
        S_O: "iOS",
        info: "Pronto, o App será aberto, você receberá uma confirmação do que foi enviado e poderá utilizar \r\n                   em telas como Ocorrências, cadastramento de documentos entre outras.",
        src: "https://www.brcondominio.com.br/br1/app/images/area_transf_9.jpg"
    }];
    $scope.meses = [{
        nome: "JANEIRO",
        idx: 1
    }, {
        nome: "FEVEREIRO",
        idx: 2
    }, {
        nome: "MAR�?O",
        idx: 3
    }, {
        nome: "ABRIL",
        idx: 4
    }, {
        nome: "MAIO",
        idx: 5
    }, {
        nome: "JUNHO",
        idx: 6
    }, {
        nome: "JULHO",
        idx: 7
    }, {
        nome: "AGOSTO",
        idx: 8
    }, {
        nome: "SETEMBRO",
        idx: 9
    }, {
        nome: "OUTUBRO",
        idx: 10
    }, {
        nome: "NOVEMBRO",
        idx: 11
    }, {
        nome: "DEZEMBRO",
        idx: 12
    }];
    $scope.contador_tres = [{
        idx: 1
    }, {
        idx: 2
    }, {
        idx: 3
    }];
    $scope.posicao = 0;
    $scope.calendarView = "month";
    $scope.viewDate = new Date;
    var actions = [{
        label: "<i class='far fa-calendar'></i>",
        onClick: function (args) {
            $scope.alert.show("Edited", args.calendarEvent)
        }
    }, {
        label: "<i class='far fa-minus-circle'></i>",
        onClick: function () {
            $scope.alert.show("Deleted", args.calendarEvent)
        }
    }];
    $scope.events = [{
        title: "An event",
        color: calendarConfig.colorTypes.warning,
        startsAt: moment().startOf("week").subtract(2, "days").add(8, "hours").toDate(),
        endsAt: moment().startOf("week").add(1, "week").add(9, "hours").toDate(),
        draggable: true,
        resizable: true,
        actions: actions
    }, {
        title: '<i class="fas fa-microphone-slash"></i> <span class="text-primary">Another event</span>, width a <i>html</i> title',
        color: calendarConfig.colorTypes.info,
        startsAt: moment().subtract(1, "day").toDate(),
        endsAt: moment().add(5, "days").toDate(),
        draggable: true,
        resizable: true,
        actions: actions
    }, {
        title: "This is a really long event litle that occurs on every year",
        color: calendarConfig.colorTypes.important,
        startsAt: moment().startOf("day").add(7, "hours").toDate(),
        endsAt: moment().startOf("day").add(19, "hours").toDate(),
        recursOn: "year",
        draggable: true,
        resizable: true,
        actions: actions
    }];
    $scope.cellIsOpen = true;
    $scope.addEvent = function () {
        $scope.events.push({
            title: "New event",
            startsAt: moment().startOf("day").toDate(),
            endsAt: moment().endOf("day").toDate(),
            color: calendarConfig.colorTypes.important,
            draggable: true,
            resizable: true
        })
    }
        ;
    $scope.toggle = function ($event, field, event) {
        $event.preventDefault();
        $event.stopPropagation();
        $scope.event[field] = !event[field]
    }
        ;
    $scope.imageSrc = "";
    $scope.$on("fileProgress", function (e, progress) {
        $scope.progress = progress.loaded / progress.total
    });
    $scope.submit = function () {
        if ($scope.form.file.$valid && $scope.file)
            $scope.uploadDesktop($scope.file)
    }
        ;
    $scope.acao_redirecionar_promesa = function () {
        async function espera() {
            if (typeof $scope.componenteAtual.redirectsTo !== "undefined")
                try {
                    $scope.hideLoader = true;
                    $scope.arq_foi_compartilhado = true;
                    return
                } catch (error) {
                    $scope.hideLoader = true;
                    throw new Error(`Error na espera...\n${error}`);
                }
            else
                $timeout(espera, 350)
        }
        espera()
    }
        ;
    $scope.acao_redirecionar = function (local) {
        var acao_apos_efeito = "";
        clearTimeout(acao_apos_efeito);
        let rota = $scope.stateVar.router.stateProvider.$get().current.name;
        acao_apos_efeito = setTimeout(function () {
            angular.element("#modal_diretorio_arquivos").modal("hide");
            if (rota !== local.local) {
                $scope.entradaPeloMenu = false;
                $scope.entradaPeloMenu = $scope.lugares_redirecionar_diretorio_arq.filter((e) => e.local == local.item.TAA_ROTA)[0].entradaPeloMenu;
                $scope.infinite_scroll_kill = $scope.lugares_redirecionar_diretorio_arq.filter((e) => e.local == local.item.TAA_ROTA)[0].infinite_scroll_kill;
                $scope.novaDados.setEndStartCount();
                $transitions.onSuccess({}, async function (transition) {
                    if (transition.to().name == $scope.stateVar.router.stateProvider.$get().current.name)
                        $timeout(() => {
                            $scope.acao_redirecionar_promesa()
                        }
                            , 1E3)
                });
                $transitions.onError({}, () => {
                    $scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo.");
                    $scope.goHome()
                }
                );
                $scope.load_sidebar(local.item)
            } else
                $("#modal_diretorio_arquivos").on("hidden.bs.modal", function () {
                    for (i in $scope.update_to_file) {
                        angular.element(document.getElementById("file_" + i)).css({
                            "transform": "",
                            "color": "#616a78"
                        });
                        angular.element(document.getElementById("file_" + i).children).css({
                            "color": "#616a78"
                        })
                    }
                    $scope.acaoParaTransArq(local.local)
                })
        }, 500)
    }
        ;
    $scope.preencheInput = function (resultado = "") {
        try {
            let digitos = $scope.paramHeaders.TPC_MEDIDOR_DIGITOS;
            let pesquisa = "campoNumber_";
            for (obj in $scope.paramHeaders)
                if (obj.substring(0, pesquisa.length) == pesquisa)
                    delete $scope.paramHeaders[obj];
            if (resultado.length > 0) {
                $scope.paramHeaders.resultadoInvertido = [];
                var index = 0;
                for (let i = resultado.length - 1; i >= 0; i--) {
                    $scope.paramHeaders.resultadoInvertido[index] = resultado[i];
                    index += 1
                }
                for (let i = 0; i < digitos; i++) {
                    $scope.paramHeaders["campoNumber_" + i] = [];
                    if ($scope.paramHeaders.resultadoInvertido[i] !== "x")
                        $scope.paramHeaders["campoNumber_" + i].push($scope.paramHeaders.resultadoInvertido[i]);
                    $scope.paramHeaders.show = 2
                }
                $scope.paramHeaders.tamanhoDigitosAlterado = Number(digitos)
            } else {
                for (i = 0; i < $scope.paramHeaders.TPC_MEDIDOR_DIGITOS; i++) {
                    $scope.paramHeaders["campoNumber_" + i] = [];
                    $scope.paramHeaders.show = 3
                }
                $scope.paramHeaders.tamanhoDigitosAlterado = $scope.paramHeaders.TPC_MEDIDOR_DIGITOS
            }
        } catch (error) {
            alert("Error: " + error)
        }
    }
        ;
    $scope.esvaziaInput = function (campo) {
        for (obj in $scope.paramHeaders)
            if (obj.substring(0, campo.length) == campo)
                $scope.paramHeaders[obj] = []
    }
        ;
    $scope.waitForDados = function () {
        try {
            if ($scope.dados.PROXIMA_UNIDADE !== undefined && $scope.dados.PROXIMA_UNIDADE.length > 0) {
                if ($scope.dados.PROXIMA_UNIDADE[0].DIGITOS_MES_PASSADO !== undefined && $scope.dados.PROXIMA_UNIDADE[0].DIGITOS_MES_PASSADO.length > 0)
                    $scope.paramHeaders.TPC_MEDIDOR_DIGITOS = $scope.dados.PROXIMA_UNIDADE[0].DIGITOS_MES_PASSADO;
                else
                    $scope.paramHeaders.TPC_MEDIDOR_DIGITOS = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS;
                if ($scope.dados.PROXIMA_UNIDADE[0].DIGITOS_DECIMAIS_MES_PASSADO !== undefined && $scope.dados.PROXIMA_UNIDADE[0].DIGITOS_DECIMAIS_MES_PASSADO.length > 0)
                    $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS = $scope.dados.PROXIMA_UNIDADE[0].DIGITOS_DECIMAIS_MES_PASSADO;
                else
                    $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS
            } else {
                $scope.paramHeaders.TPC_MEDIDOR_DIGITOS = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DIGITOS;
                $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS = $scope.paramHeaders.tipo_consumo.TPC_MEDIDOR_DECIMAIS
            }
        } catch (error) {
            $scope.errRetInt(error)
        }
    }
        ;
    $scope.arrumaResultFinalCampos = function () {
        if (!$scope.formData || !$scope.formData.resultFinalCampos)
            return "";
        let resultado = $scope.formData.resultFinalCampos;
        if (typeof resultado !== "string")
            resultado = resultado.toString();
        let partDecimal;
        let virgula = ",";
        if (resultado.split(".")[1] == undefined)
            partDecimal = "0";
        else
            partDecimal = resultado.split(".")[1];
        resultado = resultado.split(".")[0] + virgula + partDecimal;
        return resultado
    }
        ;
    $scope.arrumaNumerosComPontoParaVirgula = function (numero) {
        if (typeof numero !== "string")
            numero = numero.toString();
        let partDecimal;
        let virgula = ",";
        if (numero.split(".")[1] == undefined)
            partDecimal = "0";
        else
            partDecimal = numero.split(".")[1];
        numero = numero.split(".")[0] + virgula + partDecimal;
        return numero
    }
        ;
    $scope.cropImageResultado = function () {
        let cropNew, ctx, left, data, top, width, height, ajusteWidth, ajusteHeight;
        let image = $("#cropNew");
        let medidasCrop = image.cropper("getData");
        $scope.paramHeaders.cropperCouter = 0;
        $scope.paramHeaders.cropperTipo = "";
        if (image[0] !== undefined && image[0].cropper !== undefined) {
            image.cropper("destroy");
            document.getElementById("cropNew").remove()
        }
        let promiseCropInfer = new Promise(function (resolve) {
            if ($scope.dados.RESULTADOLEITURA !== undefined && $scope.dados.RESULTADOLEITURA.medidas !== undefined && Object.keys($scope.dados.RESULTADOLEITURA.medidas).length == 4 && $scope.formData.entradaManual == undefined) {
                left = $scope.dados.RESULTADOLEITURA.medidas.x,
                    $scope.formData.detec_x = left;
                top = $scope.dados.RESULTADOLEITURA.medidas.y,
                    $scope.formData.detec_y = top;
                width = $scope.dados.RESULTADOLEITURA.medidas.x_w - left,
                    $scope.formData.detec_w = width;
                height = $scope.dados.RESULTADOLEITURA.medidas.y_h - top;
                $scope.formData.detec_h = height;
                $scope.formData.resultDetec = $scope.transformArrayToNumber($scope.dados.RESULTADOLEITURA.resultado);
                $scope.paramHeaders.cropperTipo = 0;
                $scope.preencheInput($scope.dados.RESULTADOLEITURA.resultado);
                resolve()
            } else if ($scope.dados.MEDIDAS !== undefined && Object.keys($scope.dados.MEDIDAS).length == 4) {
                left = $scope.formData.medidasCropX;
                $scope.formData.leitura_x = left;
                top = $scope.formData.medidasCropY;
                $scope.formData.leitura_y = top;
                width = $scope.formData.medidasCropWidth;
                $scope.formData.leitura_w = width;
                height = $scope.formData.medidasCropHeight;
                $scope.formData.leitura_h = height;
                $scope.formData.resultLeitura = $scope.transformArrayToNumber($scope.dados.RESULTADOLEITURA.resultado);
                $scope.paramHeaders.cropperTipo = 1;
                $scope.preencheInput($scope.dados.RESULTADOLEITURA.resultado);
                resolve()
            } else if ($scope.dados.CODIGOVIOLACAO !== undefined && $scope.dados.CODIGOVIOLACAO.length > 0 || $scope.formData.entradaManual !== undefined && $scope.formData.entradaManual == 1) {
                $scope.formData.resultLeitura = "";
                $scope.paramHeaders.liberaBotao = 0;
                $scope.paramHeaders.cropperTipo = 2;
                $scope.formData.medidasCropX = medidasCrop.x;
                $scope.formData.medidasCropY = medidasCrop.y;
                $scope.formData.medidasCropWidth = medidasCrop.width;
                $scope.formData.medidasCropHeight = medidasCrop.height;
                $scope.preencheInput();
                resolve()
            } else if ($scope.dados.RESULTADOLEITURA !== undefined && $scope.dados.RESULTADOLEITURA.Filecontent !== undefined && Object.keys($scope.dados.RESULTADOLEITURA.Filecontent).length == 0) {
                $scope.formData.resultLeitura = "";
                $scope.paramHeaders.liberaBotao = 1;
                $scope.formData.entradaManual = 2;
                $scope.paramHeaders.cropperTipo = 3;
                $scope.preencheInput();
                resolve()
            } else {
                $scope.formData.resultLeitura = "";
                $scope.paramHeaders.cropperTipo = 4;
                $scope.preencheInput();
                resolve()
            }
        }
        );
        promiseCropInfer.then(function () {
            $scope.cropImageInferencia(left, top, width, height)
        })
    }
        ;
    $scope.acaoInputFocusConvidado = function (event, idx) {
        if (typeof $scope.paramHeaders.inputFocus == "undefined")
            $scope.paramHeaders.inputFocus = [];
        if (typeof $scope.formData.id_visitante_existe == "undefined")
            $scope.formData.id_visitante_existe = {};
        for (let i = 0; i < $scope.paramHeaders.inputFocus.length; i++)
            if ($scope.paramHeaders.inputFocus[i])
                $scope.paramHeaders.inputFocus[i] = false;
        if (typeof $scope.paramHeaders.inputFocus[idx] == "undefined" || $scope.paramHeaders.inputFocus[idx] == false) {
            $scope.paramHeaders.inputFocus[idx] = true;
            if ($scope.formData.id_visitante_existe[idx] == undefined)
                $scope.formData.id_visitante_existe[idx] = ""
        } else
            $scope.paramHeaders.inputFocus[idx] = false
    }
        ;
    $scope.transformArrayToNumber = function (list) {
        if (list !== undefined) {
            let number = "";
            let digitos = list.length;
            for (let i = 0; i < digitos; i++)
                number = number + list[i].toString();
            return number
        }
    }
        ;
    $scope.forcaUpload = function (dispara) {
        if (AppMobile == false && dispara !== undefined) {
            let promiseWait = new Promise(function (resolve, reject) {
                $scope.desfazerPrevInfer();
                resolve()
            }
            );
            promiseWait.then(function () {
                if (dispara === "volta")
                    $scope.movePanel(3, 0, null, 0, 0);
                else if ($scope.dispositivosMedidor.length == 0)
                    $("#" + dispara).click()
            })
        } else {
            $scope.movePanel(3, 0, null, 0, 0);
            $scope.formAjax();
            $scope.formData.txtAcao = 1;
            $scope.desfazerPrevInfer();
            $scope.formData.ID_TIPO_CONSUMO = $scope.paramHeaders.tipo_consumo.ID_TIPO_CONSUMO;
            $scope.formData.PESQUISA_CONSUMO = $scope.paramHeaders.PESQUISA_CONSUMO
        }
    }
        ;
    $scope.leitura_canto_direito = function () {
        var j = $scope.paramHeaders.tamanhoDigitosAlterado - 1;
        for (var i = 0; i <= j; i++)
            if (i < j && $scope.paramHeaders["campoNumber_" + (i + 1)][0] != undefined)
                $scope.paramHeaders["campoNumber_" + i][0] = $scope.paramHeaders["campoNumber_" + (i + 1)][0];
            else
                $scope.paramHeaders["campoNumber_" + i] = []
    }
        ;
    $scope.leitura_canto_esquerdo = function () {
        var j = $scope.paramHeaders.tamanhoDigitosAlterado - 1;
        for (var i = j; i >= 0; i--)
            if (i > 0 && $scope.paramHeaders["campoNumber_" + (i - 1)][0] != undefined)
                $scope.paramHeaders["campoNumber_" + i][0] = $scope.paramHeaders["campoNumber_" + (i - 1)][0];
            else
                $scope.paramHeaders["campoNumber_" + i] = []
    }
        ;
    $scope.desfazerPrevInfer = function () {
        if ($scope.paramHeaders.show !== undefined) {
            $("#cropNew").cropper("destroy");
            $("#cropNew").remove()
        }
        if ($scope.paramHeaders.show >= 1) {
            $("#upCrop").cropper("destroy");
            $("#upCrop")[0].src = "";
            delete $scope.componenteAtual.txtBrowse;
            $scope.componenteAtual.txtBrowse = [];
            delete $scope.formData.txtBrowse;
            for (el in $scope.paramHeaders)
                if (el.split("_")[0] == "campoNumber")
                    $scope.paramHeaders["campoNumber_" + el.split("_")[1]] = []
        }
        delete $scope.paramHeaders.medidas;
        delete $scope.formData.leitura_x;
        delete $scope.formData.leitura_y;
        delete $scope.formData.leitura_w;
        delete $scope.formData.leitura_h;
        delete $scope.formData.detec_x;
        delete $scope.formData.detec_y;
        delete $scope.formData.detec_w;
        delete $scope.formData.detec_h;
        delete $scope.formData.resultDetec;
        delete $scope.formData.resultLeitura;
        delete $scope.dados.RESULTADOLEITURA;
        delete $scope.dados.CODIGOVIOLACAO;
        delete $scope.dados.MEDIDAS;
        delete $scope.formData.medidasCropX;
        delete $scope.formData.medidasCropY;
        delete $scope.formData.medidasCropWidth;
        delete $scope.formData.medidasCropHeight;
        delete $scope.paramHeaders.show;
        delete $scope.formData.entradaManual;
        delete $scope.esperaConfigdoCrop;
        delete $scope.paramHeaders.tamanhoDigitosAlterado;
        delete $scope.paramHeaders.liberaBotao
    }
        ;
    $scope.habilitaDesabilitaCrop = function () {
        var image = $("#cropNew");
        if ($scope.paramHeaders.cropEstaDesabilitado) {
            $scope.paramHeaders.cropEstaDesabilitado = false;
            image.cropper("enable")
        } else {
            $scope.paramHeaders.cropEstaDesabilitado = true;
            image.cropper("disable")
        }
    }
        ;
    $scope.cropImageInferencia = function (leftNew, topNew, widthNew, heightNew) {
        var imageDiv = $("#cropDiv");
        var image = $("#cropNew");
        if ($("#cropNew")[0] == undefined) {
            var el = document.createElement("img");
            imageDiv[0].appendChild(el);
            el.setAttribute("id", "cropNew");
            image = $("#cropNew")
        }
        let base64 = $scope.paramHeaders.txtBrowse[0];
        if (AppMobile)
            base64 = $scope.fotos[0];
        image.css("display", "block");
        image.css("max-width", "100%");
        image[0].onload = function () {
            settingCropRetornoInferencia()
        }
            ;
        image[0].src = base64;
        function settingCropRetornoInferencia() {
            image.cropper({
                viewMode: 2,
                responsive: true,
                restore: true,
                dragMode: "move",
                zoomOnWheel: false,
                movable: false,
                preview: ".preview",
                background: false
            });
            image.on("ready", function () {
                if ($scope.paramHeaders.cropperTipo < 2) {
                    atualizaCrop();
                    image.cropper("disable");
                    $scope.paramHeaders.cropEstaDesabilitado = true;
                    $scope.$apply()
                } else {
                    delete $scope.paramHeaders.cropEstaDesabilitado;
                    atualizaCropManual();
                    $("#cropNew").cropper("enable");
                    $scope.$apply()
                }
            });
            image.on("cropstart", function () {
                $scope.esperaConfigdoCrop = true;
                $scope.$apply();
                disableScroll()
            });
            image.on("crop", function () {
                if ($scope.paramHeaders.cropperCouter > 4 && $scope.dados.ALERTA.CODIGOVIOLACAO == undefined && ($scope.formData.entradaManual == undefined || $scope.formData.entradaManual == 2)) {
                    $scope.paramHeaders.show = 3;
                    $scope.$apply()
                } else if ($scope.paramHeaders.cropperCouter > 4 && ($scope.dados.ALERTA.CODIGOVIOLACAO !== undefined || $scope.formData.entradaManual == 1)) {
                    $scope.paramHeaders.liberaBotao = 1;
                    $scope.$apply()
                }
                $scope.paramHeaders.cropperCouter += 1
            });
            image.on("cropend", function () {
                $scope.esperaConfigdoCrop = false;
                $scope.$apply();
                enableScroll()
            })
        }
        function atualizaCrop() {
            let canvasMedidas = image.cropper("getCanvasData");
            let containerMedidas = image.cropper("getContainerData");
            let multiplicadorW = containerMedidas.width / canvasMedidas.naturalWidth;
            let multiplicadorH = canvasMedidas.height / canvasMedidas.naturalHeight;
            image.cropper("setCropBoxData", {
                left: leftNew * multiplicadorW,
                top: topNew * multiplicadorH,
                width: widthNew * multiplicadorW,
                height: heightNew * multiplicadorH
            })
        }
        function atualizaCropManual() {
            let medidasManuais = image.cropper("getData");
            let canvasMedidas = image.cropper("getCanvasData");
            let containerMedidas = image.cropper("getContainerData");
            let multiplicadorW = containerMedidas.width / canvasMedidas.naturalWidth;
            let multiplicadorH = canvasMedidas.height / canvasMedidas.naturalHeight;
            if (AppMobile)
                if ($scope.formData.medidasCropX !== undefined)
                    image.cropper("setCropBoxData", {
                        left: $scope.formData.medidasCropX * multiplicadorW,
                        top: $scope.formData.medidasCropY * multiplicadorH,
                        width: $scope.formData.medidasCropWidth * multiplicadorW,
                        height: $scope.formData.medidasCropHeight * multiplicadorW
                    });
                else
                    image.cropper("setCropBoxData", {
                        left: medidasManuais.x,
                        top: medidasManuais.y * .25,
                        width: medidasManuais.width,
                        height: medidasManuais.height * .1
                    });
            else if ($scope.formData.medidasCropX !== undefined)
                image.cropper("setCropBoxData", {
                    left: Math.round($scope.formData.medidasCropX * multiplicadorW),
                    top: $scope.formData.medidasCropY * multiplicadorH,
                    width: Math.round($scope.formData.medidasCropWidth * multiplicadorW),
                    height: $scope.formData.medidasCropHeight * multiplicadorW
                });
            else
                image.cropper("setCropBoxData", {
                    left: medidasManuais.x,
                    top: medidasManuais.y * 4,
                    width: medidasManuais.width,
                    height: medidasManuais.height * .25
                })
        }
    }
        ;
    $scope.ajusteResultFinalCampos = function (quant_decimal) {
        let lista = "";
        let pesquisa = "campoNumber_";
        for (obj in $scope.paramHeaders)
            if (obj.substring(0, pesquisa.length) == pesquisa && $scope.paramHeaders[obj].length > 0)
                lista = lista.concat($scope.paramHeaders[obj][0].toString());
        lista = lista.split("");
        lista = lista.reverse();
        lista = lista.join("");
        lista = lista.toString();
        var totalSize = lista.length;
        var parteInteira = lista.slice(0, totalSize - quant_decimal);
        var parteDecimal;
        var ponto = ".";
        if (quant_decimal == 0)
            parteDecimal = "0";
        else
            parteDecimal = lista.slice(totalSize - quant_decimal, totalSize);
        return $scope.formData.resultFinalCampos = parseFloat(parteInteira + ponto + parteDecimal)
    }
        ;
    $scope.cropImageForModal = function () {
        let cropNew = document.createElement("canvas");
        let croppedImage = new Image;
        if ($scope.formData.resultLeitura !== undefined && $scope.formData.resultLeitura.length == 0) {
            $scope.formData.resultLeitura = $scope.formData.resultFinalCampos;
            $scope.formData.leitura_x = $("#cropNew").cropper("getData").x;
            $scope.formData.leitura_y = $("#cropNew").cropper("getData").y;
            $scope.formData.leitura_w = $("#cropNew").cropper("getData").width;
            $scope.formData.leitura_h = $("#cropNew").cropper("getData").height
        }
        cropNew.width = $("#cropNew").cropper("getData").width;
        cropNew.height = $("#cropNew").cropper("getData").height;
        cropNew.getContext("2d").drawImage($("#cropNew").get(0), $("#cropNew").cropper("getData").x, $("#cropNew").cropper("getData").y, $("#cropNew").cropper("getData").width, $("#cropNew").cropper("getData").height, 0, 0, $("#cropNew").cropper("getData").width, $("#cropNew").cropper("getData").height);
        return cropNew.toDataURL()
    }
        ;
    $scope.cancelouInput = true;
    $scope.uploadFiles = function (campo, fotoSize, caminho, ...funcoes) {
        var changeSize = [];
        $scope.$maxSize = false;
        $scope.busy = true;
        $scope.hide = true;
        if ($scope.paramHeaders[campo] !== undefined)
            $scope.paramHeaders[campo] = $scope.paramHeaders[campo].filter(function (e) {
                return typeof e != "string"
            });
        if ($scope.formData[campo] === undefined || $scope.formData[campo].length === 0)
            $scope.formData[campo] = $scope.paramHeaders[campo];
        if (campo !== undefined && $scope.formData[campo] !== undefined && $scope.formData[campo].length > 0) {
            for (let i = 0; i < $scope.formData[campo].length; i++)
                changeSize[i] = new Promise(function (resolve, reject) {
                    var imgPre = angular.element("#" + caminho + i)[0];
                    var widthR = imgPre.naturalWidth;
                    var heightR = imgPre.naturalHeight;
                    if (widthR + heightR > fotoSize) {
                        var widthN = Math.floor(fotoSize * (widthR / (widthR + heightR)));
                        var heightN = Math.floor(fotoSize - widthN);
                        var offScreenCanvas = document.createElement("canvas");
                        offScreenCanvas.width = widthN;
                        offScreenCanvas.height = heightN;
                        offScreenCanvas.getContext("2d").drawImage(imgPre, 0, 0, widthN, heightN);
                        offScreenCanvas.toBlob(function (blob) {
                            if ($scope.formData[campo][i].name == undefined)
                                blob.name = "foto_" + i + ".jpeg";
                            else
                                blob.name = $scope.formData[campo][i].name;
                            blob.lastModifiedDate = new Date;
                            $scope.formData[campo + "_" + i] = blob;
                            if (blob.size > 2E6) {
                                $scope.sizeBlob = blob.size;
                                $scope.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                                reject($scope.formData)
                            } else
                                resolve($scope.formData)
                        }, "image/jpeg", .8)
                    } else {
                        var widthN = widthR;
                        var heightN = heightR;
                        var offScreenCanvas = document.createElement("canvas");
                        offScreenCanvas.width = widthN;
                        offScreenCanvas.height = heightN;
                        offScreenCanvas.getContext("2d").drawImage(imgPre, 0, 0, widthN, heightN);
                        offScreenCanvas.toBlob(function (blob) {
                            if ($scope.formData[campo][i].name == undefined)
                                blob.name = "foto_" + i + ".jpeg";
                            else
                                blob.name = $scope.formData[campo][i].name;
                            blob.lastModifiedDate = new Date;
                            $scope.formData[campo + "_" + i] = blob;
                            if (blob.size > 2E6) {
                                $scope.sizeBlob = blob.size;
                                reject($scope.formData);
                                $scope.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.")
                            } else
                                resolve($scope.formData)
                        }, "image/jpeg", .8)
                    }
                }
                );
            Promise.all(changeSize).then(function () {
                delete $scope.formData[campo];
                ajaxFotos($scope.formData)
            }).catch(function (err) {
                $scope.busy = false;
                $scope.hideLoaderMain = true;
                $scope.$maxSize = true;
                $timeout(function () {
                    $scope.$maxSize = false
                }, 5E3);
                $scope.mensagemDeErroEmModal("Não foi possível enviar o arquivo. Certifique que o mesmo não esteja corrompido.")
            })
        } else
            ajaxFotos($scope.formData);
        function blobToFile(blob, filename) {
            file = new File([blob], filename, {
                type: "image/jpeg"
            });
            file.lastModifiedDate = new Date;
            file.name = filename;
            file.size = blob.size;
            return file
        }
        function cleanFormData() {
            Object.keys($scope.formData).forEach(function (key) {
                const n = campo.length;
                if (key.substr(0, n) == campo)
                    delete $scope.formData[key]
            })
        }
        function ajaxFotos(form) {
            try {
                Upload.upload({
                    url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                    method: "POST",
                    data: form
                }).then(function (response) {
                    $scope.hideLoaderMain = true;
                    $("#contatoModal").modal("hide");
                    for (var item in response.data)
                        $scope.dados[item] = response.data[item];
                    $scope.busy = false;
                    $scope.loaded = true;
                    if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    else {
                        if ($scope.dados.ALERTA) {
                            $scope.alertShowAll = true;
                            $scope.panel = $scope.dados.ALERTA.PANEL;
                            if ($scope.dados.ALERTA.MODAL == "0")
                                angular.element("#modalResposta").modal("show");
                            $scope.cleanParamData(0, null, "txtBrowse");
                            $scope.cleanParamData(1, null, "dados");
                            if (funcoes !== undefined)
                                for (i in funcoes)
                                    $scope[funcoes[i]]();
                            $scope.cleanAllDadosParam("formData", campo + "_")
                        }
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                            $window.scrollTo(0, 0);
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.STARTDATE == "1")
                            $scope.startDate();
                        if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                            $scope.dados.CONTROLE.STATUS = 1;
                            $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                            $scope.promptReload = false;
                            $scope.alertShowAll = false;
                            $scope.modalAlertShow = true
                        }
                    }
                }).catch(function (responseError) {
                    $scope.hideLoaderMain = true;
                    $scope.errRetInt(responseError)
                }),
                    function (response) {
                        $scope.busy = true;
                        $scope.formErrorJs({
                            stack: "Error na função uploadFiles",
                            message: "Error na função uploadFiles"
                        });
                        $scope.errRet(true)
                    }
            } catch (error) {
                $scope.formErrorJs(error);
                $scope.errRet(true)
            }
        }
    }
        ;
    $scope.uploadFilesMedidor = function (campo, id, ...funcoes) {
        scop.componenteLoader.progressBar.set(0, "");
        scop.componenteLoader.msnLoader = "Enviando";
        $scope.busy = true;
        $scope.hide = true;
        let imageMedidorCorte = $(id);
        let base64 = imageMedidorCorte.cropper("getCroppedCanvas").toDataURL("image/jpeg", .8);
        let imageSettingUp = new Promise((resolve, reject) => {
            if (base64.length > 0 && campo !== null)
                acaoParaFotoMedidor(resolve, reject);
            else if (campo == null) {
                $scope.formData.medidasCropX = Math.round(imageMedidorCorte.cropper("getData").x);
                $scope.formData.medidasCropY = Math.round(imageMedidorCorte.cropper("getData").y);
                $scope.formData.medidasCropWidth = Math.round(imageMedidorCorte.cropper("getData").width);
                $scope.formData.medidasCropHeight = Math.round(imageMedidorCorte.cropper("getData").height);
                resolve($scope.formData)
            } else {
                $scope.renderModalLoader();
                $scope.mensagemDeErroEmModal("Houve um problema com a foto. Por favor tente outra foto...");
                reject()
            }
        }
        );
        imageSettingUp.then(function () {
            delete $scope.formData[campo];
            ajaxFotos($scope.formData)
        }).catch(function () {
            $scope.renderModalLoader();
            $scope.busy = false;
            $scope.hideLoaderMain = true;
            $scope.mensagemDeErroEmModal("Não foi possível enviar o arquivo. Certifique que o mesmo não esteja corrompido.")
        });
        function blobToFile(blob, filename) {
            file = new File([blob], filename, {
                type: "image/jpeg"
            });
            file.lastModifiedDate = new Date;
            file.name = filename;
            file.size = blob.size;
            return file
        }
        function cleanFormData() {
            Object.keys($scope.formData).forEach(function (key) {
                const n = campo.length;
                if (key.substr(0, n) == campo)
                    delete $scope.formData[key]
            })
        }
        function acaoParaFotoMedidor(resolve, reject) {
            if ($scope.paramHeaders.tipo_consumo == undefined || $scope.paramHeaders.tipo_consumo.ID_TIPO_CONSUMO == undefined || $scope.paramHeaders.ID_UNIDADE == undefined)
                reject();
            if (imageMedidorCorte[0].cropper == undefined)
                reject();
            let imageAjuste = new Image;
            let canvasAjuste = document.createElement("canvas");
            let ctxAjuste = canvasAjuste.getContext("2d");
            let widthA = 600;
            let heightA = 600;
            imageAjuste.onload = function () {
                canvasAjuste.width = widthA;
                canvasAjuste.height = heightA;
                ctxAjuste.drawImage(imageAjuste, 0, 0, canvasAjuste.width, canvasAjuste.height);
                $scope.paramHeaders.txtBrowse = [];
                $scope.paramHeaders.txtBrowse[0] = canvasAjuste.toDataURL("image/jpeg", .8);
                if (AppMobile) {
                    $scope.fotos = [];
                    $scope.fotos[0] = canvasAjuste.toDataURL("image/jpeg", .8)
                }
                canvasAjuste.toBlob(function (blob) {
                    blob.name = "foto_" + $scope.paramHeaders.tipo_consumo.ID_TIPO_CONSUMO + "_" + $scope.paramHeaders.ID_UNIDADE + ".jpeg";
                    blob.lastModifiedDate = new Date;
                    $scope.formData[campo + "_0"] = blob;
                    if (blob.size > 2E6) {
                        $scope.sizeBlob = blob.size;
                        reject($scope.formData)
                    } else
                        resolve($scope.formData)
                }, "image/jpeg", .8)
            }
                ;
            imageAjuste.src = base64
        }
        function ajaxFotos(form) {
            try {
                Upload.upload({
                    url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                    method: "POST",
                    data: form
                }).then(function (response) {
                    scop.componenteLoader.progressBar.set(100, "");
                    $scope.hideLoaderMain = true;
                    $("#contatoModal").modal("hide");
                    for (var item in response.data)
                        $scope.dados[item] = response.data[item];
                    $scope.busy = false;
                    $scope.loaded = true;
                    if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $scope.renderModalLoader();
                            $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    else {
                        if ($scope.dados.ALERTA) {
                            $scope.alertShowAll = true;
                            $scope.panel = $scope.dados.ALERTA.PANEL;
                            if ($scope.dados.ALERTA.MODAL == "0")
                                angular.element("#modalResposta").modal("show");
                            $scope.cleanParamData(1, null, "dados");
                            if (funcoes !== undefined)
                                for (i in funcoes)
                                    try {
                                        $scope[funcoes[i]]()
                                    } catch (error) {
                                        $scope.renderModalLoader();
                                        $scope.mensagemDeErroEmModal("Algum problema ocorreu no processo de ler o medidor. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                                    }
                            $scope.cleanAllDadosParam("formData", campo + "_")
                        }
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                            $window.scrollTo(0, 0);
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.STARTDATE == "1")
                            $scope.startDate();
                        if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                            $scope.formErrorJs({
                                stack: JSON.stringify(response.data),
                                message: "Error no processo de envio de foto"
                            });
                            $scope.dados.CONTROLE.STATUS = 1;
                            $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                            $scope.promptReload = false;
                            $scope.alertShowAll = false;
                            $scope.modalAlertShow = true
                        }
                        $scope.renderModalLoader()
                    }
                }, function (resp) {
                    if (resp.status !== 200) {
                        $scope.formErrorJs({
                            stack: JSON.stringify(resp.data),
                            message: "Error na função uploadFilesMedidor(Status=" + resp.status.toString() + ")"
                        });
                        scop.renderModalLoader();
                        scop.errRetInt(resp)
                    }
                }, function (evt) {
                    $scope.componenteLoader.aparecerLoader = true;
                    $scope.componenteLoader.progressBar.set(parseInt(60 * evt.loaded / evt.total), "");
                    if (parseInt(60 * evt.loaded / evt.total) >= 50)
                        $scope.componenteLoader.bloquearCancelar = true;
                    if (parseInt(60 * evt.loaded / evt.total) === 60)
                        scop.componenteLoader.processoCold()
                }).catch(function (responseError) {
                    $scope.formErrorJs({
                        stack: responseError.stack,
                        message: responseError.message
                    });
                    $scope.renderModalLoader();
                    $scope.hideLoaderMain = true;
                    $scope.errRetInt(responseError)
                }),
                    function (response) {
                        $scope.renderModalLoader();
                        $scope.busy = true;
                        $scope.formErrorJs({
                            stack: JSON.stringify(response.data),
                            message: "Error na function uploadFilesMedidor(function Response)"
                        });
                        $scope.errRet(true)
                    }
            } catch (error) {
                $scope.renderModalLoader();
                $scope.formErrorJs(error);
                $scope.errRet(true)
            }
        }
    }
        ;
    $scope.photo_modal = function () {
        if ($scope.dados.ALERTA !== undefined && ($scope.dados.ALERTA.MENSAGEM == "danger" || $scope.dados.ALERTA.MENSAGEM == "warning") || $scope.dados.CONTROLE.MENSAGEM == "warning" || $scope.dados.CONTROLE.MENSAGEM == "danger")
            return;
        function abrir_photo_modal() {
            if (typeof $scope.paramHeaders.temaSelecionado == "undefined" || $scope.paramHeaders.temaSelecionado.length == 0)
                $scope.paramHeaders.temaSelecionado = 0;
            $(".btn_open_photo_modal").attr("disabled", true);
            $(".photo_modal").css({
                "display": "flex"
            });
            $(".photo_modal").append("<div id='img_photo_modal' style='margin: 0 auto;'>" + "<img src='" + RemoteURL + "inicio.cfm?instance=" + $scope.paramHeaders.photo_modal_FILELINK + "' style='padding: 10px 10px 105px 0'></img>" + "</div>")
        }
        function fechar_photo_modal() {
            $(".btn_open_photo_modal").attr("disabled", false);
            $("#img_photo_modal").remove();
            if (AppMobile == false) {
                $(".photo_modal_campo_email").removeClass("photo_modal_campo_email_on");
                $(".photo_modal_campo_email").addClass("photo_modal_campo_email_off")
            }
            $(".photo_modal").css({
                "display": ""
            });
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            });
            delete visible;
            $scope.paramHeaders.show_button_confirmar_convite = false
        }
        $(".sidebar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".topbar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".photo_modal .campo_botoes .fechar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".photo_modal .campo_botoes_confirmar_tema .fechar_confirmar_tema").unbind().click(function () {
            fechar_photo_modal()
        });
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27)
                fechar_photo_modal()
        });
        if (AppMobile == false) {
            $(".photo_modal .campo_botoes .botoes.compartilhar").unbind().click(function () {
                $(".photo_modal_campo_email, .photo_modal_campo_email_off").toggleClass("photo_modal_campo_email_off photo_modal_campo_email_on")
            });
            $(".photo_modal .photo_modal_campo_email .fechar_form_photo_modal").unbind().click(function () {
                $(".photo_modal_campo_email, .photo_modal_campo_email_off").toggleClass("photo_modal_campo_email_off photo_modal_campo_email_on")
            })
        }
        let visible = $(".photo_modal").is(":visible");
        if (visible === false) {
            if ($scope.dados.Dados_Convite) {
                $scope.paramHeaders.photo_modal_FILELINK = $scope.dados.Dados_Convite;
                $scope.paramHeaders.photo_modal_ID_VISITANTE = $scope.dados.Dados_Visita;
                $scope.paramHeaders.photo_modal_ID_APE = $scope.dados.Dados_Pessoa;
                $scope.formData.txtEmailVisitante = $scope.dados.Dados_Email
            }
            if ($scope.dados.INFO_EXISTENTE && $scope.formData.txtEmailVisitante === undefined)
                $scope.formData.txtEmailVisitante = $scope.dados.INFO_EXISTENTE[0].MOTORISTA;
            abrir_photo_modal()
        } else
            fechar_photo_modal()
    }
        ;
    $scope.photo_modal_preview = function (TEMA_PREVIEW_FILELINK, MODELO_CLIENTE, MODELO_TEMA, index = null) {
        function abrir_photo_modal() {
            $scope.paramHeaders.conviteAlterado = false;
            $scope.paramHeaders.freioConviteAlterado = true;
            $scope.paramHeaders.temaSelecionado = MODELO_TEMA;
            $(".btn_open_photo_modal").attr("disabled", true);
            $(".photo_modal_preview").css({
                "display": "flex"
            });
            $(".photo_modal_preview").append("<div id='img_photo_modal' style='margin: 0 auto;'>" + "<img src='" + RemoteURL + "inicio.cfm?instance=" + TEMA_PREVIEW_FILELINK + "' style='padding: 10px 10px 105px 0'></img>" + "</div>");
            $("html,body").css({
                "overflow": "hidden",
                "height": "100%",
                "position": "fixed"
            })
        }
        function fechar_photo_modal() {
            $scope.paramHeaders.show_button_confirmar_convite = false;
            $(".btn_open_photo_modal").attr("disabled", false);
            $("#img_photo_modal").remove();
            $(".photo_modal_campo_email").removeClass("photo_modal_campo_email_on");
            $(".photo_modal_campo_email").addClass("photo_modal_campo_email_off");
            $(".photo_modal_preview").css({
                "display": ""
            });
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            });
            delete visible
        }
        $(".sidebar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".topbar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".photo_modal_preview .campo_botoes .fechar").unbind().click(function () {
            fechar_photo_modal()
        });
        $(".photo_modal_preview .campo_botoes_confirmar_tema .fechar_confirmar_tema").unbind().click(function () {
            fechar_photo_modal()
        });
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27)
                fechar_photo_modal()
        });
        let visible = $(".photo_modal_preview").is(":visible");
        if (visible === false) {
            $scope.paramHeaders.photo_modal_FILELINK = TEMA_PREVIEW_FILELINK;
            $scope.paramHeaders.photo_modal_MODELO_CLIENTE = MODELO_CLIENTE;
            $scope.paramHeaders.photo_modal_MODELO_TEMA = MODELO_TEMA;
            $scope.paramHeaders.photo_modal_index = index;
            abrir_photo_modal()
        } else
            fechar_photo_modal()
    }
        ;
    $scope.webcam_modal = function () {
        function abrir_webcam_modal() {
            $(".btn_open_webcam_modal").attr("disabled", true);
            $(".webcam_modal").show();
            $("html,body").css({
                "overflow": "hidden",
                "height": "100%",
                "position": "fixed"
            })
        }
        function fechar_webcam_modal() {
            $(".btn_open_webcam_modal").attr("disabled", false);
            $(".webcam_modal_campo_email").removeClass("webcam_modal_campo_email_on");
            $(".webcam_modal_campo_email").addClass("webcam_modal_campo_email_off");
            $(".webcam_modal").hide();
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            });
            delete visible
        }
        $(".sidebar_webcam").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(".topbar_webcam").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(".webcam_modal .campo_botoes .fechar").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27)
                fechar_photo_modal()
        });
        $(".webcamModal2 .campo_botoes .botoes .compartilhar").unbind().click(function () {
            $(".webcam_modal_campo_email, .webcam_modal_campo_email_off").toggleClass("webcam_modal_campo_email_off webcam_modal_campo_email_on")
        });
        let visible = $(".webcam_modal").is(":visible");
        if (visible === false)
            try {
                abrir_webcam_modal()
            } catch (error) {
                $scope.mensagemDeErroEmModal("Houve algum problema na abertura do seu dispositivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
            }
        else
            fechar_webcam_modal()
    }
        ;
    $scope.webcam_modal_medidor = function () {
        function abrir_webcam_modal() {
            $(".btn_open_webcam_modal").attr("disabled", true);
            $(".webcam_modal").show();
            $("html,body").css({
                "overflow": "hidden",
                "height": "100%",
                "position": "fixed"
            });
            try {
                let owidth = $("#snapVideo")[0].offsetWidth;
                let oheight = $("#snapVideo")[0].offsetHeight;
                let ratio = $("#snapVideo")[0].width / $("#snapVideo")[0].height;
                let ajuste_width = owidth;
                let ajuste_height = owidth / ratio;
                let medida;
                if (ajuste_height > ajuste_width) {
                    medida = ajuste_width;
                    x_img_units = 0;
                    y_img_units = (ajuste_height - ajuste_width) / 2
                } else {
                    medida = ajuste_height;
                    x_img_units = (ajuste_width - ajuste_height) / 2;
                    y_img_units = 0
                }
                $(".rect_class").width(medida);
                $(".rect_class").height(medida)
            } catch (error) {
                console.log(error, "error")
            }
        }
        function fechar_webcam_modal() {
            $(".btn_open_webcam_modal").attr("disabled", false);
            $(".webcam_modal_campo_email").removeClass("webcam_modal_campo_email_on");
            $(".webcam_modal_campo_email").addClass("webcam_modal_campo_email_off");
            $(".webcam_modal").hide();
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            });
            delete visible
        }
        $(".sidebar_webcam").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(".topbar_webcam").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(".webcam_modal .campo_botoes .fechar").unbind().click(function () {
            fechar_webcam_modal()
        });
        $(document).on("keyup", function (e) {
            e.preventDefault();
            if (e.keyCode === 27)
                fechar_photo_modal()
        });
        $(".webcamModal2 .campo_botoes .botoes .compartilhar").unbind().click(function () {
            $(".webcam_modal_campo_email, .webcam_modal_campo_email_off").toggleClass("webcam_modal_campo_email_off webcam_modal_campo_email_on")
        });
        let visible = $(".webcam_modal").is(":visible");
        if (visible === false)
            try {
                abrir_webcam_modal()
            } catch (error) {
                $scope.mensagemDeErroEmModal("Houve algum problema na abertura do seu dispositivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
            }
        else
            fechar_webcam_modal()
    }
        ;
    $scope.plusOpenDoc = function (id, index) {
        var link = angular.element("#" + id + index)[0].src;
        let nome = link.substr(link.lastIndexOf("/") + 1, link.lastIndexOf("?") - 1 - link.lastIndexOf("/"));
        let mimeType = "image/" + link.substr(link.lastIndexOf(".") + 1, link.lastIndexOf("?") - 1 - link.lastIndexOf("."));
        $scope.cordovaCopyFile2(link, nome, locapa, mimeType)
    }
        ;
    $scope.onGalleryClose = function () {
        $timeout(function () {
            $scope.isOpen = false;
            if ($scope.killValue == undefined)
                $scope.noScroll(false)
        }, 500)
    }
        ;
    $scope.opts = {
        shareButtons: [{
            id: "download",
            label: "Download da imagem",
            url: "{{raw_image_url}}",
            download: true
        }],
        tapToToggleControls: false,
        index: 0,
        history: false,
        bgOpacity: .8,
        fullscreenEl: false,
        maxSpreadZoom: 3.1,
        hideAnimationDuration: 500,
        showAnimationDuration: 500
    };
    $scope.onGalleryOpen = function (link, index, id = "img_") {
        $timeout(function () {
            if ($scope.killValue == undefined)
                $scope.noScroll(true);
            $scope.setFoto(link, index, id);
            $scope.isOpen = true
        }, 500)
    }
        ;
    $scope.onGalleryOpenUpload = function (id, index) {
        var link = angular.element("#" + id + index)[0].src;
        $timeout(function () {
            if ($scope.killValue == undefined)
                $scope.noScroll(true);
            $scope.setFotoUpload(id, link, index);
            $scope.isOpen = true
        }, 500)
    }
        ;
    $scope.setFotoUpload = function (id, link, index) {
        $scope.slides = [];
        var widthReal = angular.element(document.getElementById(id + index))[0].naturalWidth;
        var heightReal = angular.element(document.getElementById(id + index))[0].naturalHeight;
        foto = {
            src: link,
            w: widthReal,
            h: heightReal
        };
        $scope.slides.push(foto)
    }
        ;
    $scope.setFoto = function (link, index, id) {
        $scope.slides = [];
        var widthReal = angular.element(document.getElementById(id + index))[0].naturalWidth;
        var heightReal = angular.element(document.getElementById(id + index))[0].naturalHeight;
        $scope.sourceM = link;
        foto = {
            src: link,
            w: widthReal,
            h: heightReal
        };
        $scope.slides.push(foto)
    }
        ;
    $scope.toggleFabCal = function () {
        $(".fabs").removeClass("campoMenuOn");
        $(".fabs").removeClass("campoMenuOff");
        $(".fabs").addClass("campoMenuOff")
    }
        ;
    var flag = 1;
    $scope.prev_card = function () {
        var freio = 0;
        if (flag == 0 && freio == 0) {
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_principal");
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_esquerda");
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_direita");
            flag = 2;
            freio = 1
        }
        if (flag == 1 && freio == 0) {
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_principal");
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_esquerda");
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_direita");
            flag = 0;
            freio = 1
        }
        if (flag == 2 && freio == 0) {
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_principal");
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_esquerda");
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_direita");
            flag = 1;
            freio = 1
        }
    }
        ;
    $scope.next_card = function () {
        var freio = 0;
        if (flag == 0 && freio == 0) {
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_principal");
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_esquerda");
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_direita");
            flag = 1;
            freio = 1
        }
        if (flag == 1 && freio == 0) {
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_principal");
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_esquerda");
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_direita");
            flag = 2;
            freio = 1
        }
        if (flag == 2 && freio == 0) {
            angular.element(".icon_2").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_2").addClass("card_principal");
            angular.element(".icon_3").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_3").addClass("card_esquerda");
            angular.element(".icon_1").removeClass("esconder_card card_principal card_esquerda card_direita");
            angular.element(".icon_1").addClass("card_direita");
            flag = 0;
            freio = 1
        }
    }
        ;
    $scope.setOptions = function (srcType, qual) {
        var widthSet = Math.floor(qual / 2.33);
        var heightSet = Math.floor(qual - widthSet);
        var options = {
            quality: 80,
            destinationType: Camera.DestinationType.FILE_URI,
            sourceType: Camera.PictureSourceType[srcType],
            encodingType: Camera.EncodingType.JPEG,
            mediaType: Camera.MediaType.PICTURE,
            allowEdit: false,
            correctOrientation: false,
            targetHeight: heightSet,
            targetWidth: widthSet
        };
        return options
    }
        ;
    $scope.setOptionsQRCode = function (srcType, qual) {
        var widthSet = Math.floor(qual / 2.33);
        var heightSet = Math.floor(qual - widthSet);
        var options = {
            quality: 50,
            destinationType: Camera.DestinationType.FILE_URI,
            sourceType: Camera.PictureSourceType[srcType],
            encodingType: Camera.EncodingType.JPEG,
            mediaType: Camera.MediaType.PICTURE,
            allowEdit: false,
            correctOrientation: false,
            targetHeight: heightSet,
            targetWidth: widthSet
        };
        return options
    }
        ;
    $scope.setOptionsMedidor = function (srcType, qual) {
        var widthSet = Math.floor(qual / 2.33);
        var heightSet = Math.floor(qual - widthSet);
        var options = {
            quality: 50,
            destinationType: Camera.DestinationType.FILE_URI,
            sourceType: Camera.PictureSourceType[srcType],
            encodingType: Camera.EncodingType.JPEG,
            mediaType: Camera.MediaType.PICTURE,
            allowEdit: false,
            correctOrientation: true,
            targetHeight: heightSet,
            targetWidth: widthSet
        };
        return options
    }
        ;
    $scope.fotos = new Array;
    $scope.resetFotos = function () {
        if (AppMobile === true)
            $scope.fotos = []
    }
        ;
    $scope.configOpenCameraDemandaAdmCamera = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraDemandaAdmSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraOcorrenciasCamera = function () {
        return {
            srcType: "CAMERA",
            n: 4,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraAcessoCamera = function () {
        return {
            srcType: "CAMERA",
            n: 7,
            qual: 3E3,
            foto_avulsa: 1
        }
    }
        ;
    $scope.configOpenCameraOcorrenciasSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 4,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraAcessoSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 7,
            qual: 3E3,
            foto_avulsa: 1
        }
    }
        ;
    $scope.configOpenCameraComunicadoCamera = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraDocumentoCamera = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraCadastroCamera = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraComunicadoSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraDocumentoSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraCadastroSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraClassificadosCamera = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.configOpenCameraClassificadosSavedPhotoAlbum = function () {
        return {
            srcType: "SAVEDPHOTOALBUM",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.openCamera = function (config) {
        var srcType = $scope[config]().srcType;
        var n = $scope[config]().n;
        var qual = Number($scope[config]().qual);
        try {
            $scope.$errorFotoSize = false;
            $scope.$errorFotoMime = false;
            $scope.$errorFoto = false;
            function getFileEntry(f) {
                window.resolveLocalFileSystemURL(f, function (fileEntry) { }, function () {
                    createNewFileEntry(f)
                })
            }
            function createNewFileEntry(f) {
                window.resolveLocalFileSystemURL(cordova.file.cacheDirectory, function success(dirEntry) {
                    dirEntry.getFile("tmpFile.jpeg", {
                        create: true,
                        exclusive: false
                    }, function (fileEntry) { }, function (error) {
                        tratarJSON(error)
                    })
                }, function (error) {
                    tratarJSON(error)
                })
            }
            function imageSize(img, qual) {
                var width = img.naturalWidth;
                var height = img.naturalHeight;
                var padrao = width + height;
                if (padrao > Number(qual)) {
                    var ratio = Number(qual) / padrao;
                    var newWidth = Math.floor(ratio * width);
                    var newHeight = Math.floor(ratio * height);
                    $scope.targetHeight = newHeight;
                    $scope.targetWidth = newWidth
                }
            }
            function fileSize(img) {
                $scope.paramHeaders.txtBrowse = [];
                var src = img.src;
                let base64Length = src.length - src.indexOf("," + 1);
                let padding = src.charAt(src.length - 2) === "=" ? 2 : src.charAt(src.length - 1) === "=" ? 1 : 0;
                let fileSize = base64Length * .75 - padding;
                let regex = /\.(png|gif|jpe?g)/i;
                let mimeType = src.substr(src.lastIndexOf(".") + 1, src.lastIndexOf("?"));
                const filePromise = new Promise(function (resolve, reject) {
                    if (fileSize < 2048E3 && regex.test(src)) {
                        $scope.paramHeaders.txtBrowse.push(src);
                        $scope.esmaecerMailMobile(0);
                        resolve()
                    } else {
                        if (!regex.test(src))
                            $scope.$errorFotoMime = true;
                        if (fileSize > 2048E3)
                            $scope.$errorFotoSize = true;
                        $scope.fotos = [];
                        $timeout(function () {
                            $scope.$errorFotoSize = false;
                            $scope.$errorFotoMime = false;
                            $scope.$apply()
                        }, 5E3);
                        $scope.$apply();
                        reject($scope.paramHeaders.txtBrowse)
                    }
                }
                );
                filePromise.then(function () { })
            }
            function onSuccess(f) {
                if (AppMobile && device.platform == "iOS") {
                    StatusBar.hide();
                    StatusBar.show();
                    scop.timeout(() => {
                        StatusBar.show()
                    }
                    )
                }
                if ($scope.fotos.length < n + 1) {
                    getFileEntry(f);
                    $scope.fotos.push(f);
                    const promise = new Promise(function (resolve, reject) {
                        if ($scope.fotos.length < n + 1)
                            resolve($scope.fotos);
                        else {
                            $scope.$errorFoto = true;
                            $scope.fotos.splice($scope.fotos.length - 1, 1);
                            $timeout(function () {
                                $scope.$errorFoto = false;
                                $scope.$apply()
                            }, 5E3);
                            $scope.$apply();
                            reject()
                        }
                    }
                    );
                    promise.then(function (txtBrowser) {
                        setTimeout(function () {
                            var index = $scope.fotos.length - 1;
                            var img = document.getElementById("fimg_" + index);
                            try {
                                fileSize(img)
                            } catch (error) {
                                tratarJSON(error.message, "error ao executar a fileSize")
                            }
                        }, 500);
                        $scope.$apply()
                    }).catch(function () {
                        $scope.cleanParamData(2, n, "fotos");
                        $scope.cleanParamData(0, n, "txtBrowse");
                        $scope.$digest()
                    })
                }
            }
            function onFail(error) {
                if (AppMobile && device.platform == "iOS") {
                    StatusBar.hide();
                    StatusBar.show();
                    scop.timeout(() => {
                        StatusBar.show()
                    }
                    )
                }
                if (error.toLowerCase() !== "no image selected")
                    alert("Error: " + error)
            }
            var options = $scope.setOptions(srcType, qual);
            var func = createNewFileEntry;
            navigator.camera.getPicture(onSuccess, onFail, options)
        } catch (err) {
            $scope.mensagemDeErroEmModal("Houve algum problema na abertura do seu dispositivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.configOpenCameraMedidor = function () {
        return {
            srcType: "CAMERA",
            n: 1,
            qual: 3E3
        }
    }
        ;
    $scope.openCameraMedidor = function (config) {
        $scope.desfazerPrevInfer();
        var srcType = $scope[config]().srcType;
        var n = $scope[config]().n;
        var qual = Number($scope[config]().qual);
        function getFileEntry(f) {
            window.resolveLocalFileSystemURL(f, function (fileEntry) { }, function () {
                createNewFileEntry(f)
            })
        }
        function createNewFileEntry(f) {
            window.resolveLocalFileSystemURL(cordova.file.cacheDirectory, function success(dirEntry) {
                dirEntry.getFile("tmpFile.jpeg", {
                    create: true,
                    exclusive: false
                }, function (fileEntry) { }, function (error) {
                    tratarJSON(error)
                })
            }, function (error) {
                tratarJSON(error)
            })
        }
        function onSuccess(f) {
            let fotoArquivoPromessa = new Promise(function (resolve, reject) {
                window.resolveLocalFileSystemURL(f, function (fileEntry) {
                    fileEntry.file(function (cordovaFile) {
                        try {
                            const reader = new FileReader;
                            reader.onloadend = function () {
                                if (reader.error) {
                                    $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.");
                                    reject()
                                } else {
                                    const blob = new Blob([reader.result], {
                                        type: cordovaFile.type
                                    });
                                    blob.lastModifiedDate = new Date;
                                    blob.name = cordovaFile.name;
                                    blob.size = cordovaFile.size;
                                    blob.type = cordovaFile.type;
                                    $scope.base = reader.result;
                                    resolve($scope.base)
                                }
                            }
                                ;
                            reader.readAsDataURL(cordovaFile)
                        } catch (error) {
                            reject();
                            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                        }
                    })
                }, function () {
                    createNewFileEntry(f)
                })
            }
            );
            fotoArquivoPromessa.then(function (base64) {
                $scope.fotos = [];
                $scope.fotos.push(base64);
                $scope.paramHeaders.show = 1;
                $("#upCropMobile")[0].src = base64;
                $scope.cropImageNew("#upCropMobile");
                $scope.$apply()
            }).catch(function (erro) {
                $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
            })
        }
        function onFail(error) {
            if (error.toLowerCase() !== "no image selected") {
                $scope.forcaUpload("volta");
                alert("Error: " + error)
            }
        }
        var options = $scope.setOptionsMedidor(srcType, qual);
        try {
            navigator.camera.getPicture(onSuccess, onFail, options)
        } catch (err) {
            $scope.forcaUpload("volta");
            $scope.mensagemDeErroEmModal("Houve algum problema na abertura do seu dispositivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.imagemParaTeste = "";
    $scope.dataUrlToFile = function (dataUrl, nome) {
        let arr = dataUrl.split(",")
            , mime = arr[0].match(/:(.*?);/)[1]
            , bstr = atob(arr[1])
            , n = bstr.length
            , u8arr = new Uint8Array(n);
        while (n--)
            u8arr[n] = bstr.charCodeAt(n);
        return new File([u8arr], nome, {
            type: mime
        })
    }
        ;
    $scope.imagemParaTeste = "";
    $scope.cameraNoMobileMedidor = function () {
        let tiraFotoMedidor = document.getElementById("tira_foto_medidor");
        let fecharFotoMedidor = document.getElementById("fechar");
        let modal = document.getElementById("webcam_modal");
        let flipCamera = document.getElementById("flipMedidor");
        let modalDisplay = window.getComputedStyle(modal).display;
        tiraFotoMedidor.addEventListener("click", callbackFotoMedidorSucesso);
        fecharFotoMedidor.addEventListener("click", callbackFecharModal);
        flipCamera.addEventListener("click", callbackFlipCamera);
        startCamera();
        function callbackFotoMedidorSucesso() {
            comandoExecutaCropper()
        }
        function callbackFecharModal() {
            $scope.medidorCam.stop()
        }
        function comandoFecharModal() {
            $(".webcam_modal").hide();
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            })
        }
        function comandoExecutaCropper() {
            let esperadoCropper = new Promise((resolve, reject) => {
                $scope.componenteAtual.cropImageNew("#upCrop");
                $scope.paramHeaders.show = 1;
                $scope.$apply();
                let arquivo_foto = $scope.dataUrlToFile($scope.medidorCam.snap().toDataURL("image/jpeg", 1), "foto_" + $scope.componenteAtual.generateUUID() + ".jpeg");
                resolve(arquivo_foto)
            }
            );
            esperadoCropper.then((base) => {
                $timeout(() => {
                    $scope.componenteAtual.txtBrowse = [];
                    $scope.componenteAtual.txtBrowse[0] = base;
                    $scope.busy = false;
                    $scope.$apply();
                    comandoFecharModal();
                    $scope.medidorCam.stop()
                }
                    , 100)
            }
            )
        }
        function callbackFlipCamera() {
            callbackFecharModal();
            comandoFecharModal();
            $scope.medidorCam.flip();
            startCamera()
        }
        function startCamera() {
            $scope.medidorCam.start().then(() => {
                $scope.webcam_modal_medidor()
            }
            ).catch((err) => {
                comandoFecharModal()
            }
            )
        }
    }
        ;
    $scope.openCameraQRCode = function () {
        var srcType = "CAMERA";
        var n = 1;
        var qual = Number(1E3);
        function createNewFileEntry(f) {
            window.resolveLocalFileSystemURL(cordova.file.cacheDirectory, function success(dirEntry) {
                dirEntry.getFile("tmpFile.jpeg", {
                    create: true,
                    exclusive: false
                }, function (fileEntry) { }, function (error) {
                    tratarJSON(error)
                })
            }, function (error) {
                tratarJSON(error)
            })
        }
        $scope.base = "";
        function onSuccess(f) {
            if (AppMobile && device.platform == "iOS") {
                StatusBar.hide();
                StatusBar.show();
                scop.timeout(() => {
                    StatusBar.show()
                }
                )
            }
            let fotoArquivoPromessa = new Promise(function (resolve, reject) {
                window.resolveLocalFileSystemURL(f, function (fileEntry) {
                    fileEntry.file(function (cordovaFile) {
                        try {
                            const reader = new FileReader;
                            reader.onloadend = function () {
                                if (reader.error) {
                                    $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.");
                                    reject()
                                } else {
                                    const blob = new Blob([reader.result], {
                                        type: cordovaFile.type
                                    });
                                    blob.lastModifiedDate = new Date;
                                    blob.name = cordovaFile.name;
                                    blob.size = cordovaFile.size;
                                    blob.type = cordovaFile.type;
                                    $scope.base = reader.result;
                                    resolve($scope.base)
                                }
                            }
                                ;
                            reader.readAsDataURL(cordovaFile)
                        } catch (error) {
                            reject();
                            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                        }
                    })
                }, function () {
                    createNewFileEntry(f)
                })
            }
            );
            fotoArquivoPromessa.then(function (base64) {
                var elemCanvas = document.createElement("canvas");
                var ctx = elemCanvas.getContext("2d");
                var image = new Image;
                image.onload = function () {
                    elemCanvas.width = image.naturalWidth;
                    elemCanvas.height = image.naturalHeight;
                    ctx.drawImage(image, 0, 0, elemCanvas.width, elemCanvas.height);
                    let promiseQRCode = new Promise(function (resolve, reject) {
                        var imageData = ctx.getImageData(0, 0, elemCanvas.width, elemCanvas.height);
                        let code = jsQR(imageData.data, imageData.width, imageData.height);
                        if (code.data)
                            resolve(code.data);
                        else
                            reject()
                    }
                    );
                    promiseQRCode.then(function (leitura) {
                        if ($scope.formData == undefined)
                            $scope.formData = [];
                        $scope.formData.txtAcao = 8;
                        $scope.paramHeaders.show_hide_foto = 0;
                        $scope.paramHeaders.alterarUnidadeOuSolicitante = false;
                        $scope.paramHeaders.txtBrowse = [];
                        $scope.resetFotos();
                        $scope.formData.QR_CODIGO = leitura;
                        $scope.formAjax(null, "modal_acesso_porteiro_qr_code")
                    }).catch(function (erro) {
                        delete $scope.base;
                        if (scop.dados.ALERTA === undefined)
                            scop.dados.ALERTA = {};
                        scop.alertShowAll = true;
                        scop.dados.ALERTA.MODAL = "0";
                        scop.dados.ALERTA.MENSAGEM = "warning";
                        scop.dados.ALERTA.RESPOSTA = "<h4>Não foi possível ler o QRCode tente mais uma vez.<h4>\r\n                                                          <div><button class='btn btn-dark' type='button'\r\n                                                           data-dismiss='modal' aria-hidden='true'\r\n                                                            onclick=''>FECHAR</button></p><br>";
                        scop.$apply();
                        angular.element("#modalResposta").modal("show")
                    })
                }
                    ;
                image.src = base64
            })
        }
        function onFail(error) {
            if (AppMobile && device.platform == "iOS") {
                StatusBar.hide();
                StatusBar.show();
                scop.timeout(() => {
                    StatusBar.show()
                }
                )
            }
            if (error.toLowerCase() !== "no image selected")
                alert("Error: " + error)
        }
        var options = $scope.setOptionsQRCode(srcType, qual);
        try {
            navigator.camera.getPicture(onSuccess, onFail, options)
        } catch (error) {
            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.uploadPic = function (campo, ...funcoes) {
        const localURLToFileData = [];
        if ($scope.formData[campo] === undefined || $scope.formData[campo].length === 0)
            $scope.formData[campo] = $scope.paramHeaders[campo];
        for (let i = 0; i < $scope.fotos.length; i++)
            localURLToFileData[i] = new Promise(function (resolve, reject) {
                const url = $scope.fotos[i];
                window.resolveLocalFileSystemURL(url, function (fileEntry) {
                    let fileEntryPromise = new Promise(function (resolve, reject) {
                        try {
                            resolve(fileEntry)
                        } catch (error) {
                            reject();
                            $scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo.")
                        }
                    }
                    );
                    fileEntryPromise.then(function (fileEntry) {
                        fileEntry.file(function (cordovaFile) {
                            try {
                                const reader = new FileReader;
                                reader.onloadend = function () {
                                    if (reader.error)
                                        reject(reader.error);
                                    else {
                                        const blob = new Blob([reader.result], {
                                            type: cordovaFile.type
                                        });
                                        blob.lastModifiedDate = new Date;
                                        blob.name = cordovaFile.name;
                                        blob.size = cordovaFile.size;
                                        blob.type = cordovaFile.type;
                                        $scope.formData["txtBrowse_" + i] = blob;
                                        resolve($scope.formData)
                                    }
                                }
                                    ;
                                reader.readAsArrayBuffer(cordovaFile)
                            } catch (error) {
                                $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                            }
                        })
                    }).catch(function (error) {
                        tratarJSON(error, " error na uploadPic fileEntry")
                    })
                }, function (error) {
                    $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                })
            }
            );
        Promise.all(localURLToFileData).then(function (formDataFile) {
            $scope.busy = true;
            $scope.hide = true;
            delete formDataFile[campo];
            delete $scope.formData[campo];
            formDataFile = $scope.formData;
            function cleanFormData() {
                Object.keys($scope.formData).forEach(function (key) {
                    const n = campo.length;
                    if (key.substr(0, n) == campo)
                        delete $scope.formData[key]
                })
            }
            try {
                Upload.upload({
                    url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                    method: "POST",
                    data: formDataFile
                }).then(function (response) {
                    $scope.hideLoaderMain = true;
                    $("#contatoModal").modal("hide");
                    for (var item in response.data)
                        $scope.dados[item] = response.data[item];
                    $scope.busy = false;
                    $scope.hide = true;
                    if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                        $timeout(function () {
                            $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                        }, 3E3);
                    else {
                        if ($scope.dados.ALERTA) {
                            $scope.alertShowAll = true;
                            $scope.panel = $scope.dados.ALERTA.PANEL;
                            if ($scope.dados.ALERTA.MODAL == "0")
                                angular.element("#modalResposta").modal("show");
                            try {
                                if (funcoes !== undefined)
                                    for (i in funcoes)
                                        $scope[funcoes[i]]();
                                $scope.fotos = []
                            } catch (error) {
                                alert("Error: " + error)
                            }
                        }
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                            $window.scrollTo(0, 0);
                        if ($scope.dados.ALERTA && $scope.dados.ALERTA.STARTDATE == "1")
                            $scope.startDate();
                        if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                            $scope.dados.CONTROLE.STATUS = 1;
                            $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                            $scope.promptReload = false;
                            $scope.alertShowAll = false;
                            $scope.modalAlertShow = true
                        }
                    }
                }).catch(function (responseError) {
                    $scope.hideLoaderMain = true;
                    tratarJSON($scope.dados, "$scope.dados");
                    $scope.errRetInt(responseError)
                }),
                    function (response) {
                        $scope.busy = true
                    }
            } catch (error) {
                $scope.formErrorJs(error);
                $scope.errRet(true)
            }
        }).catch(function (error) {
            $scope.formErrorJs(error);
            $window.alert("Error: " + error)
        })
    }
        ;
    $scope.generateUUID = function () {
        return ([1E7] + -1E3 + -4E3 + -8E3 + -1E11).replace(/[018]/g, (c) => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16))
    }
        ;
    $scope.acionarCam = function () {
        scop.medidorCam = "";
        let rota = scop.stateVar.router.stateProvider.$get().current.name;
        const webcamElem = document.getElementById("snapVideo");
        const snapCam = new Webcam(webcamElem, "user");
        scop.medidorCam = snapCam;
        let picture;
        $("#tira_foto_medidor").one("click", function (e) {
            picture = snapCam.snap();
            if ($scope.paramHeaders.txtBrowse == undefined && (rota == "psq_acesso_porteiro" || rota == "state_go_to_the_page"))
                $scope.paramHeaders.txtBrowse = [];
            if (scop.componenteAtual.txtBrowse == undefined && !(rota == "psq_acesso_porteiro" || rota == "state_go_to_the_page"))
                scop.componenteAtual.txtBrowse = [];
            let dataFile = scop.dataUrlToFile(picture.toDataURL("image/jpg", .8), "foto" + generateUUID() + ".jpg");
            if (rota == "psq_acesso_porteiro" || rota == "state_go_to_the_page")
                $scope.paramHeaders.txtBrowse.push(dataFile);
            else
                scop.componenteAtual.txtBrowse.push(dataFile);
            scop.$apply();
            if (scop.componenteAtual.esmaecerMail !== undefined)
                scop.componenteAtual.esmaecerMail();
            $(".btn_open_webcam_modal").attr("disabled", false);
            $(".webcam_modal").hide();
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            });
            snapCam.stop();
            $("#tira_foto_medidor").unbind()
        });
        $("#flipMedidor").on("click", function (e) {
            snapCam.flip();
            snapCam.start()
        });
        snapCam.start().then((result) => {
            scop.paramHeaders.naoTemDispositivo = false;
            scop.componenteAtual.jaAcionouWebcam = true;
            if (snapCam._webcamList.length > 1)
                document.getElementById("flipMedidor").style.display = "";
            $("#fechar").one("click", function () {
                $(".btn_open_webcam_modal").attr("disabled", false);
                $(".webcam_modal").hide();
                $("html,body").css({
                    "overflow": "",
                    "height": "",
                    "position": ""
                });
                if (document.getElementById("flipMedidor").style.display !== "")
                    document.getElementById("flipMedidor").style.display = "none";
                snapCam.stop();
                $("#tira_foto_medidor").unbind()
            });
            scop.timeout(() => {
                scop.$apply()
            }
            )
        }
        ).catch((err) => {
            let rota = scop.stateVar.router.stateProvider.$get().current.name;
            if (rota == "psq_acesso_porteiro" || rota == "state_go_to_the_page") {
                scop.paramHeaders.naoTemDispositivo = true;
                scop.$apply();
                setTimeout(function () {
                    scop.paramHeaders.naoTemDispositivo = false;
                    scop.$apply()
                }, 7E3)
            } else
                setTimeout(function () {
                    if (scop.dados.ALERTA === undefined)
                        scop.dados.ALERTA = {};
                    scop.alertShowAll = true;
                    scop.dados.ALERTA.MODAL = "0";
                    scop.dados.ALERTA.MENSAGEM = "warning";
                    scop.dados.ALERTA.RESPOSTA = "<h4>Não foi detectado uma camera disponível no momento! Verifique também a\r\n                                                     permissão de utilização da câmera no seu navegador.<h4>\r\n                                                      <div><button class='btn btn-dark' type='button'\r\n                                                       data-dismiss='modal' aria-hidden='true'\r\n                                                        onclick=''>FECHAR</button></p><br>";
                    scop.$apply();
                    angular.element("#modalResposta").modal("show")
                }, 500);
            $(".btn_open_webcam_modal").attr("disabled", false);
            $(".webcam_modal").hide();
            $("html,body").css({
                "overflow": "",
                "height": "",
                "position": ""
            })
        }
        )
    }
        ;
    $scope.changeVarConvite = true;
    $scope.execMaterialFloat = function (name) {
        $timeout(function () {
            materialDoFloat($("#" + name))
        }, 200)
    }
        ;
    $scope.execMaterialFloatConvite = function (name) {
        $timeout(function () {
            materialDoFloat($("#" + name))
        }, 200);
        if ($scope.changeVarConvite !== undefined) {
            $scope.changeVarConvite = false;
            $timeout(function () {
                $scope.$apply()
            })
        } else {
            $scope.changeVarConvite = true;
            $timeout(function () {
                $scope.$apply()
            })
        }
    }
        ;
    $scope.esmaecerMail = function (index, ...injecao) {
        for (let i = 0; i < 6; i++)
            angular.element("#mail_" + i).addClass("mail_esmaecer");
        angular.element("#mail_" + index).removeClass("mail_esmaecer");
        if (injecao !== undefined)
            for (i = 0; i < injecao.length; i++)
                $scope[injecao[i]]();
        function setObject() {
            if ($scope.paramHeaders.txtBrowse !== undefined)
                for (let i = 0; i < $scope.paramHeaders.txtBrowse.length; i++)
                    if ($scope.paramHeaders.txtBrowse[i] != undefined)
                        $scope.paramHeaders.txtBrowse[i]["fotoEscolhida"] = i
        }
        return [$scope.formData.fotoEscolhida = index, setObject()]
    }
        ;
    $scope.esmaecerMailMobile = function (index) {
        for (let i = 0; i < 6; i++)
            angular.element("#mobile_mail_" + i).addClass("mail_esmaecer");
        angular.element("#mobile_mail_" + index).removeClass("mail_esmaecer");
        return [$scope.formData.fotoEscolhida = index]
    }
        ;
    $scope.resetMailMobile = function (set, index, campo) {
        var selecionado = $scope.fotos[index].fotoEscolhida;
        $scope.cleanParamData(set, index, campo);
        var sizeObj = $scope.fotos.length;
        if ($scope.fotos.fotoEscolhida !== selecionado)
            if ($scope.fotos.fotoEscolhida == 0 && sizeObj >= 2)
                $scope.esmaecerMailMobile(0);
            else if ($scope.fotos.fotoEscolhida == 0 && sizeObj < 2)
                delete $scope.fotos.fotoEscolhida;
            else if ($scope.fotos.fotoEscolhida < selecionado) {
                selecionado = $scope.fotos.fotoEscolhida;
                $scope.esmaecerMailMobile(selecionado)
            } else {
                selecionado = $scope.fotos.fotoEscolhida - 1;
                $scope.esmaecerMailMobile(selecionado)
            }
        else if ($scope.fotos.fotoEscolhida == 0 && sizeObj < 1)
            delete $scope.fotos.fotoEscolhida;
        else
            $scope.esmaecerMailMobile(0)
    }
        ;
    $scope.resetMail = function (set, index, campo) {
        var selecionado = $scope.paramHeaders.txtBrowse[index].fotoEscolhida;
        $scope.cleanParamData(set, index, campo);
        var sizeObj = $scope.paramHeaders.txtBrowse.length;
        if ($scope.paramHeaders.txtBrowse[0] == "foto_avulsa" && sizeObj == 1)
            delete $scope.paramHeaders.txtBrowse;
        if ($scope.formData.fotoEscolhida !== selecionado)
            if ($scope.formData.fotoEscolhida == 0 && sizeObj >= 2)
                $scope.esmaecerMail(0);
            else if ($scope.formData.fotoEscolhida == 0 && sizeObj < 2)
                delete $scope.formData.fotoEscolhida;
            else if ($scope.formData.fotoEscolhida < selecionado) {
                selecionado = $scope.formData.fotoEscolhida;
                $scope.esmaecerMail(selecionado)
            } else {
                selecionado = $scope.formData.fotoEscolhida - 1;
                $scope.esmaecerMail(selecionado)
            }
        else if ($scope.formData.fotoEscolhida == 0 && sizeObj < 1)
            delete $scope.formData.fotoEscolhida;
        else
            $scope.esmaecerMail(0)
    }
        ;
    $scope.verForm = function (form) {
        return form
    }
        ;
    $scope.controlar_card = function (id, index) {
        $scope.paramHeaders.indexxx = index;
        $scope.paramHeaders.focus = $scope.paramHeaders.focus + 1;
        if ($scope.paramHeaders.focus == 2)
            $scope.paramHeaders.focus = 0
    }
        ;
    $scope.fecharModal = function (campo) {
        $("#" + campo).modal("hide")
    }
        ;
    $scope.preSelectColor = function (color) {
        $timeout(() => {
            $(".cor_atual_focusOff").removeClass("cor_atual_focusOff");
            $("#" + color + "_modal").addClass("cor_atual_focusOff");
            $("#troca_cor").removeClass("btn_borda_validacao_vermelho");
            $("#troca_cor").addClass("btn_borda_validacao_cinza")
        }
            , 200)
    }
        ;
    $scope.selectColorAng = function (arrayJson, index, varJson) {
        $(".cor_atual_focusOff").removeClass("cor_atual_focusOff");
        var id = $scope.dados[arrayJson][index][varJson];
        setTimeout(function () {
            angular.element("#" + id).addClass("cor_atual_focusOff");
            angular.element("#troca_cor").removeClass("btn_borda_validacao_vermelho");
            angular.element("#troca_cor").addClass("btn_borda_validacao_cinza")
        }, 500)
    }
        ;
    $scope.checkPlacaCar = function (dadosJson) {
        var dadosJson = String(dadosJson);
        var regex = /^[a-zA-Z]{3}-[0-9]{1}[0-9a-zA-Z]{1}[0-9]{2}/g;
        if (dadosJson.match(regex)) {
            $scope.placaBR = true;
            $scope.paramHeaders.txtPlaca_pessoa = 0
        } else {
            $scope.placaBR = false;
            $scope.paramHeaders.txtPlaca_pessoa = 1
        }
    }
        ;
    $scope.findKey = function (campo, valor) {
        if ($scope.dados[campo]) {
            campo = $scope.dados[campo];
            for (i = 0; i < campo.length; i++)
                for (chave in campo[i])
                    if (campo[i][chave] == valor)
                        return $scope.temChave = true
        }
    }
        ;
    $scope.QRCODE = function () {
        cordova.plugins.barcodeScanner.scan(function (result) {
            if (result.cancelled != true) {
                $scope.formData.QR_CODIGO = result.text;
                $scope.formAjax(null, "modal_acesso_porteiro_qr_code")
            }
        }, function (error) {
            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }, {
            showFlipCameraButton: true,
            showTorchButton: true,
            preferFrontCamera: false,
            torchOn: false,
            orientation: "portrait",
            saveHistory: true,
            prompt: "Place the barcode inside the scan area",
            resultDisplayDuration: 2E3,
            formats: "QR_CODE, PDF_417",
            disableAnimations: true,
            disableSuccessBeep: true
        })
    }
        ;
    $scope.previewCAM = function () {
        try {
            $scope.desfazerPrevInfer();
            window.scrollTo(0, 0);
            disableScroll();
            window.screen.orientation.lock("portrait");
            let options = {
                x: 0,
                y: 0,
                width: $window.innerWidth,
                height: $window.innerHeight,
                camera: CameraPreview.CAMERA_DIRECTION.BACK,
                toBack: true,
                tapPhoto: false,
                tapFocus: true,
                storeToFile: false,
                previewDrag: false,
                disableExitfHeaderStripping: true
            };
            CameraPreview.startCamera(options);
            CameraPreview.setZoom(1);
            var rect = document.createElement("div");
            var pai_tira_foto = document.createElement("div");
            var tira_foto_btn = document.createElement("button");
            var sai_foto_btn = document.createElement("button");
            rect.className += "rect_class";
            pai_tira_foto.className += "pai_tira_foto";
            tira_foto_btn.className += "tira_foto_class";
            sai_foto_btn.className += "sai_foto_class";
            tira_foto_btn.setAttribute("id", "tira_foto");
            sai_foto_btn.setAttribute("id", "sai_foto");
            $("#ui_view").css("display", "none");
            $("header.topbar.topbar-mobile").css("display", "none");
            $("aside.sidebar").css("display", "");
            $("html, body").css("background-color", "transparent");
            $(".container-fluid")[1].appendChild(rect);
            $(".container-fluid")[1].appendChild(pai_tira_foto).appendChild(tira_foto_btn);
            $(".container-fluid")[1].appendChild(sai_foto_btn);
            $("#sai_foto").html('<i class="fas fa-times"></i>');
            $("#tira_foto").html('<i class="far fa-circle"></i>');
            $(".rect_class").width($(window).width());
            $(".rect_class").height($(window).width());
            var rect_coords = rect.getBoundingClientRect();
            var x_coord = rect_coords.left
                , y_coord = rect_coords.top;
            x_coord = 0;
            y_coord = Math.abs(($(window).height() - $(window).width()) / 2);
            angular.element("#tira_foto").on("click", function () {
                var rect_width = rect.offsetWidth
                    , rect_height = rect.offsetHeight;
                CameraPreview.takePicture({
                    width: 0,
                    height: 0,
                    quality: 100
                }, function (base64PictureData) {
                    let promiseCamFoto = new Promise(function (resolve, reject) {
                        CameraPreview.stopCamera();
                        $("#sai_foto").remove();
                        $(".tira_foto_class").remove();
                        $(".rect_class").remove();
                        $("html, body").css("background-color", "");
                        $("aside.sidebar").css("display", "");
                        $("header.topbar.topbar-mobile").css("display", "");
                        $("#ui_view").css("display", "");
                        resolve(base64PictureData)
                    }
                    );
                    promiseCamFoto.then(function (base) {
                        $("#upCrop")[0].src = "data:image/jpeg:base64," + base;
                        $scope.cropImage(base64PictureData);
                        $scope.paramHeaders.show = 1;
                        setTimeout(function () {
                            window.screen.orientation.unlock();
                            enableScroll();
                            $scope.$apply()
                        }, 1E3)
                    }).catch(function (error) {
                        $("#sai_foto").remove();
                        $(".tira_foto_class").remove();
                        $(".rect_class").remove();
                        $("html, body").css("background-color", "");
                        $("aside.sidebar").css("display", "");
                        $("header.topbar.topbar-mobile").css("display", "");
                        $("#ui_view").css("display", "");
                        CameraPreview.stopCamera();
                        window.screen.orientation.unlock();
                        enableScroll();
                        alert("Error: " + error)
                    })
                }, function (err) {
                    $("#sai_foto").remove();
                    $(".tira_foto_class").remove();
                    $(".rect_class").remove();
                    $("html, body").css("background-color", "");
                    $("aside.sidebar").css("display", "");
                    $("header.topbar.topbar-mobile").css("display", "");
                    $("#ui_view").css("display", "");
                    CameraPreview.stopCamera();
                    window.screen.orientation.unlock();
                    enableScroll();
                    $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
                })
            });
            angular.element("#sai_foto").on("click", function () {
                $("#sai_foto").remove();
                $(".tira_foto_class").remove();
                $(".rect_class").remove();
                $("html, body").css("background-color", "");
                $("aside.sidebar").css("display", "");
                $("header.topbar.topbar-mobile").css("display", "");
                $("#ui_view").css("display", "");
                CameraPreview.stopCamera();
                window.screen.orientation.unlock();
                enableScroll();
                $scope.movePanel(3, 0, null, 0, 0);
                $scope.paramHeaders.txtBrowse = [];
                $scope.formAjax();
                $scope.formData.txtAcao = 1;
                $scope.desfazerPrevInfer();
                $scope.formData.ID_TIPO_CONSUMO = $scope.paramHeaders.tipo_consumo.ID_TIPO_CONSUMO;
                $scope.formData.PESQUISA_CONSUMO = $scope.paramHeaders.PESQUISA_CONSUMO
            })
        } catch (error) {
            $("#sai_foto").remove();
            $(".tira_foto_class").remove();
            $(".rect_class").remove();
            $("html, body").css("background-color", "");
            $("aside.sidebar").css("display", "");
            $("header.topbar.topbar-mobile").css("display", "");
            $("#ui_view").css("display", "");
            CameraPreview.stopCamera();
            window.screen.orientation.unlock();
            enableScroll();
            $scope.mensagemDeErroEmModal("Aconteceu um error ao tirar a foto. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.rotateCanvas = function () {
        try {
            var image = $("#upCrop");
            var cropNew = document.createElement("canvas");
            cropNew.width = image[0].naturalWidth;
            cropNew.height = image[0].naturalHeight;
            cropNew.getContext("2d").save();
            cropNew.getContext("2d").translate(.5 * image[0].naturalWidth, .5 * image[0].naturalHeight);
            cropNew.getContext("2d").rotate(Math.PI / 2);
            cropNew.getContext("2d").translate(-.5 * image[0].naturalWidth, -.5 * image[0].naturalHeight);
            cropNew.getContext("2d").drawImage(image.get(0), 0, 0, image[0].naturalWidth, image[0].naturalHeight);
            cropNew.getContext("2d").restore();
            $("img#upCrop").remove();
            $("#cropIcon").remove();
            var imageRota = document.createElement("img");
            imageRota.setAttribute("id", "upCrop");
            $("#canvas_test")[0].appendChild(imageRota);
            $("#upCrop").css("display", "block");
            $("#upCrop").css("max-width", "100%");
            $("#canvas_test button").html('<i id="cropIcon" class="fas fa-redo" \r\n                                            style=" position: absolute;\r\n                                                    top: 25px;\r\n                                                    left: 225px;\r\n                                                    z-index: 100;"></i> ');
            $("img#upCrop")[0].src = cropNew.toDataURL("image/jpeg", .8);
            $scope.paramHeaders.txtBrowse[0] = cropNew.toDataURL("image/jpeg", .8)
        } catch (error) {
            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.b64toBlob = function (b64Data, contentType, sliceSize) {
        var byteCharacters = atob(b64Data);
        var byteArrays = [];
        try {
            for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
                var slice = byteCharacters.slice(offset, offset + sliceSize);
                var byteNumbers = new Array(slice.length);
                for (var i = 0; i < slice.length; i++)
                    byteNumbers[i] = slice.charCodeAt(i);
                var byteArray = new Uint8Array(byteNumbers);
                byteArrays.push(byteArray)
            }
            var blob = new Blob(byteArrays, {
                type: contentType
            });
            return blob
        } catch (error) {
            $scope.mensagemDeErroEmModal("Houve algum problema ao ler o arquivo. Por favor, tente novamente mais tarde e se persistir entre em contato com a administração.")
        }
    }
        ;
    $scope.btn_count = 0;
    $scope.info_slide = function () {
        $scope.btn_count += 1;
        let qtd_elem = $scope.filterPlatformDiretorioTransfere().length;
        if ($scope.btn_count < qtd_elem) {
            $(".info_slide > .slides_info > .slide_info").css({
                "transform": "translate(0px, calc(-400px *" + $scope.btn_count + "))",
                "transition": "1s"
            });
            if ($scope.btn_count + 1 == qtd_elem) {
                $("#slide_btn_circle .fas").removeClass("fa-angle-double-down");
                $("#slide_btn_circle .fas").addClass("fa-angle-double-up");
                $("#slide_btn_circle .fas").css({
                    "animation": "inv_bounce 1.5s linear infinite"
                })
            }
        } else {
            $("#slide_btn_circle .fas").removeClass("fa-angle-double-up");
            $("#slide_btn_circle .fas").addClass("fa-angle-double-down");
            $("#slide_btn_circle .fas").css({
                "animation": ""
            });
            $scope.btn_count = 0;
            $(".info_slide > .slides_info > .slide_info").css({
                "transform": "translate(0px, calc(-400px *" + $scope.btn_count + "))",
                "transition": ".25"
            })
        }
    }
        ;
    $scope.objs2 = [];
    $scope.listaNumerosInput = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    $scope.dragDropComplete = function (obj, data, evt) {
        try {
            let index = $scope[obj].indexOf(data);
            if (index > -1)
                $scope[obj].splice(index, 1);
            else
                $scope[obj].push(data)
        } catch (error) {
            console.log("")
        }
    }
        ;
    $scope.onDragComplete = function (indexP, data, evt) {
        $scope.paramHeaders["campoNumber_" + indexP] = []
    }
        ;
    $scope.onDropComplete = function (indexP, data, evt) {
        try {
            let index = $scope.paramHeaders["campoNumber_" + indexP].indexOf(data);
            if (index == -1) {
                $scope.paramHeaders["campoNumber_" + indexP] = [];
                $scope.paramHeaders["campoNumber_" + indexP].push(data)
            }
        } catch (error) {
            console.log("")
        }
    }
        ;
    $scope.executeScrollTouch = function () {
        angular.element(".numberDrag").on("touchstart", function (e) {
            $scope.renderOnTouchMouse = true;
            $scope.$apply();
            disableScroll()
        });
        angular.element(".button_number_slide").on("touchstart", function (e) {
            $scope.$apply();
            disableScroll()
        });
        angular.element(".numberDrag").on("mousedown", function (e) {
            $scope.renderOnTouchMouse = true;
            $scope.$apply();
            disableScroll()
        });
        angular.element(".button_number_slide").on("mousedown", function (e) {
            $scope.$apply();
            disableScroll()
        });
        angular.element(".numberDrag").on("touchend", function (e) {
            $scope.renderOnTouchMouse = false;
            $(".pulsando").removeClass("radius-pulse");
            $scope.$apply();
            enableScroll()
        });
        angular.element(".button_number_slide").on("touchend", function (e) {
            $(".pulsando").removeClass("radius-pulse");
            $scope.$apply();
            enableScroll()
        });
        angular.element(".numberDrag").on("mouseup", function (e) {
            $scope.renderOnTouchMouse = false;
            $(".pulsando").removeClass("radius-pulse");
            $scope.$apply();
            enableScroll()
        });
        angular.element(".button_number_slide").on("mouseup", function (e) {
            $(".pulsando").removeClass("radius-pulse");
            $scope.$apply();
            enableScroll()
        })
    }
        ;
    $scope.temAlguemVazio = function (pesquisa) {
        let count = 0;
        for (obj in $scope.paramHeaders) {
            if (obj.substring(0, pesquisa.length) == pesquisa && ($scope.paramHeaders[obj].length == 0 || typeof $scope.paramHeaders[obj][0] == "undefined"))
                count += 1;
            if ($scope.paramHeaders[obj] == "x")
                count += 1
        }
        if (count > 0) {
            if (count == $scope.paramHeaders.tamanhoDigitosAlterado)
                $scope.paramHeaders.posicao_leitura_sem_espaco = 2;
            else
                $scope.paramHeaders.posicao_leitura_sem_espaco = 0;
            return true
        } else {
            $scope.paramHeaders.posicao_leitura_sem_espaco = 1;
            return false
        }
    }
        ;
    $scope.addNewInputs = function () {
        let num = $scope.paramHeaders.tamanhoDigitosAlterado;
        $scope.paramHeaders["campoNumber_" + num.toString()] = [];
        $scope.paramHeaders.tamanhoDigitosAlterado += 1
    }
        ;
    $scope.removeInputs = function () {
        let num = $scope.paramHeaders.tamanhoDigitosAlterado - 1;
        delete $scope.paramHeaders["campoNumber_" + num.toString()];
        $scope.paramHeaders.tamanhoDigitosAlterado -= 1
    }
        ;
    $scope.addColorDecimal = function () {
        let index = $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS;
        angular.element("div#get_decimal_" + index).addClass("corDecimal");
        $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS += 1
    }
        ;
    $scope.removeColorDecimal = function () {
        let index = $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS - 1;
        angular.element("div#get_decimal_" + index).removeClass("corDecimal");
        $scope.paramHeaders.TPC_MEDIDOR_DECIMAIS -= 1
    }
        ;
    $scope.remoteUrlReplaceScope = function (str) {
        let nStr = str.replace("/consulta/novo/", "/");
        nStr = nStr.replace("/app/", "/");
        return nStr
    }
        ;
    $scope.remoteUrlCordova = function (str, str2 = "", _id) {
        const _el = document.getElementById(_id);
        let nStr = "";
        if ($scope.AppMobile && $scope.appMobileLoaded)
            if (cordova && cordova.file && !(indexver > 3))
                nStr = cordova.file.applicationDirectory + "www/";
            else {
                if (cordova && cordova.file && indexver > 3 && _el) {
                    nStr = cordova.file.applicationDirectory + "www/";
                    window.resolveLocalFileSystemURL(nStr + str2, function (fileEntry) {
                        _el.src = fileEntry.toURL().replace(/(www.brcondominio.com.br)/, "localhost")
                    }, function (_err) {
                        console.log(err)
                    })
                }
            }
        else {
            nStr = str;
            if ($scope.AppMobile)
                nStr = ""
        }
        return nStr
    }
        ;
    $scope.arquivosPastaTransferencia = [];
    $scope.arquivosCarregadosNoDiretorio = false;
    $scope.dispositivoOS = "";
    $scope.confirmarExclusao = [];
    $scope.confirmarExclusaoImportacao = [];
    $scope.confirmarExclusaoCollapse = [];
    $scope.removeAllFiles = function () {
        window.resolveLocalFileSystemURL(transfere, function (fileEntry) {
            let leitorDiretorio = fileEntry.createReader();
            leitorDiretorio.readEntries(function (entries) {
                for (entry of entries)
                    entry.remove(function (success) {
                        let idx = scop.arquivosPastaTransferencia.findIndex((obj) => obj.hShare + "_" + obj.name === entry.name);
                        $scope.confirmarExclusao[idx] = false;
                        $scope.update_to_file.splice(idx, 1);
                        $scope.arquivosPastaTransferencia.splice(idx, 1);
                        $scope.$apply()
                    }, function (error) {
                        console.log(error, "error")
                    })
            }, function (err) {
                console.log("Não foi possível ler o arquivo...")
            })
        }, function (err) {
            console.log(err)
        })
    }
        ;
    $scope.ajuste_texto_modal_transf = function (nome) {
        if ($scope.widthS < 359) {
            let verificacao_string = nome.length > 12 ? "..." : "";
            return nome.substring(0, 12) + verificacao_string
        } else if (360 <= $scope.widthS && $scope.widthS < 850) {
            let verificacao_string = nome.length > 17 ? "..." : "";
            return nome.substring(0, 17) + verificacao_string
        }
    }
        ;
    $scope.removeaFile = function (filename) {
        window.resolveLocalFileSystemURL(transfere + filename, function (fileEntry) {
            fileEntry.remove(function (success) {
                let idx = scop.arquivosPastaTransferencia.findIndex((obj) => obj.name === fileEntry.name);
                if ($scope.importacao_arq_diretorio)
                    if ($scope.arquivosPastaTransferencia[idx].compartilhadoRec)
                        $scope.confirmarExclusaoImportacao[idx] = false;
                    else
                        $scope.confirmarExclusaoCollapse[idx] = false;
                else
                    $scope.confirmarExclusao[idx] = false;
                $scope.arquivosPastaTransferencia.splice(idx, 1);
                $scope.update_to_file.splice(idx, 1);
                $scope.$apply()
            }, function (error) {
                console.log(error, "error ao apagar arquivo")
            })
        }, function (error) {
            console.log(error, "error ao localizar arquivo")
        })
    }
        ;
    $scope.qualArq = function (lista, index) {
        let arquivo = $scope.filterFotosRegex($scope.arquivosPastaTransferencia)[index];
        let re_arquivo = $scope.regex_ambiente;
        for (elem of lista) {
            let idx = arquivo.name.lastIndexOf(".");
            if (idx !== -1)
                if (elem === arquivo.name.substr(idx).toLowerCase())
                    return true
        }
        return false
    }
        ;
    $scope.qualArqImportacao = function (lista, index, parametro) {
        let arquivo = $scope.filterFotosEscolhida($scope.arquivosPastaTransferencia, parametro)[index];
        let re_arquivo = $scope.regex_ambiente;
        for (elem of lista) {
            let idx = arquivo.name.lastIndexOf(".");
            if (idx !== -1)
                if (elem === arquivo.name.substr(idx).toLowerCase())
                    return true
        }
        return false
    }
        ;
    $scope.qualArq_teste = function (lista, index) {
        let arquivo = $scope.JsonVsFred[index];
        let re_arquivo = /.png$|.jpeg$|.jpg$|.gif$|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/;
        for (elem of lista)
            if (elem === arquivo.name.match(re_arquivo)[0])
                return true;
        return false
    }
        ;
    $scope.arquivo_ = function (localURL, type) {
        if (indexver > 3) {
            let idxarq = $scope.arquivosPastaTransferencia.findIndex((x) => x.localURL == localURL);
            if (idxarq != -1)
                $scope.arquivo_versao2($scope.arquivosPastaTransferencia[idxarq].name, type);
            else
                $scope.mensagemDeErroEmModal("Algum problema ocorreu ao tentar abrir o arquivo. Tente outro arquivo ou instale o aplicativo certo para abri-lo.")
        } else
            cordova.plugins.fileOpener2.open(localURL, type, {
                error: function (e) {
                    $scope.mensagemDeErroEmModal("Algum problema ocorreu ao tentar abrir o arquivo. Tente outro arquivo ou instale o aplicativo certo para abri-lo.")
                },
                success: function (e) { }
            })
    }
        ;
    $scope.arquivo_versao2 = function (nomeArq, type) {
        cordova.plugins.fileOpener2.open(transfere + "/" + nomeArq, type, {
            error: function (e) {
                $scope.mensagemDeErroEmModal("Algum problema ocorreu ao tentar abrir o arquivo. Tente outro arquivo ou instale o aplicativo certo para abri-lo.")
            },
            success: function (e) { }
        })
    }
        ;
    $scope.sce = $sce;
    $scope.templateRequest = $templateRequest;
    $scope.componenteLoader = {};
    $scope.modalChamadaLoader = function (acaoModal) {
        let modal = document.getElementById("container-modal-loader");
        if (modal === null) {
            let templateUrl = $sce.getTrustedResourceUrl(RemoteURL + "objetos/loader.html");
            $("#ui_view").after(`<div id="modalLoader"><div>`);
            $templateRequest(templateUrl).then(function (template) {
                $compile($("#modalLoader").html(template).contents())($scope, function (template, $scope) {
                    trySomeTimes(async function () {
                        return await new Promise((resolve, reject) => {
                            modal = document.getElementById("container-modal-loader");
                            if (modal !== null) {
                                cachedScript2("objetos/loader.js");
                                cachedCSS("objetos/loader.css");
                                scop.componenteLoader.jaCarregouHTML = true;
                                resolve(modal)
                            } else
                                reject(modal)
                        }
                        )
                    }, function (resultado) {
                        if (typeof acaoModal == "function")
                            acaoModal(resultado)
                    }, function (error) {
                        console.log(error)
                    })
                })
            }, function (error) {
                console.log(error);
                return
            }, 5)
        } else if (typeof acaoModal == "function")
            acaoModal(modal)
    }
        ;
    $scope.renderModalLoader = function (acao = false, nomeFunc, config) {
        console.log("2@@ e o cconfig locao", config);
        $scope.componenteLoader.jaCarregouHTML = false;
        $scope.modalChamadaLoader(acaoModal);
        $compile(document.getElementById("container-modal-loader"))($scope);
        function acaoModal(modal = document.getElementById("container-modal-loader")) {
            if (acao)
                openModal(modal);
            else
                closeModal(modal)
        }
        function closeModal(modal) {
            $scope.componenteLoader.progressBar.set(0, "");
            $scope.componenteLoader.aparecerLoader = false;
            $scope.componenteLoaderbloquearCancelar = false;
            if (!!modal && typeof modal.style !== "undefined")
                modal.style.display = "none"
        }
        function openModal(modal) {
            $scope.componenteLoader.count_progress = 0;
            $scope.componenteLoader.msnLoader = "Preparando";
            $scope.componenteLoader.bloquearCancelar = false;
            $scope.componenteLoader.cancelarProcesso = false;
            $scope.componenteLoader.perguntaCancelar = true;
            $scope.componenteLoader.progressBarContainer = $("#progress-bar");
            $scope.componenteLoader.progressBar = {
                chain: [],
                progress: $scope.componenteLoader.progressBarContainer.children("progress"),
                progressBar: $scope.componenteLoader.progressBarContainer.find("progress-bar"),
                progressInfo: "",
                set: function (value, info, noPush) {
                    if (!noPush)
                        this.chain.push(value);
                    if (this.chain[0] == value)
                        this.go(value, info);
                    else {
                        var self = this;
                        setTimeout(() => {
                            self.set(value, info, true)
                        }
                            , 200)
                    }
                },
                go: function (value, info) {
                    this.progressInfo = info;
                    var self = this;
                    var interval = setInterval(() => {
                        var curr = self.progress.attr("value");
                        if (curr >= value) {
                            clearInterval(interval);
                            self.progress.attr("value", value);
                            self.progressBar.css("width", value + "%");
                            self.chain.shift()
                        } else {
                            self.progress.attr("value", ++curr);
                            self.progressBar.css("width", curr + "%")
                        }
                    }
                        , 10)
                },
                getValue: function () {
                    return this.progress.attr("value")
                }
            };
            $scope.componenteLoader.perguntaCancelar = true;
            close.onclick = function () {
                modal.style.display = "none"
            }
                ;
            window.onclick = function (event) {
                if (event.target === modal)
                    closeModal()
            }
                ;
            modal.style.display = "block";
            if ($scope.componenteLoader.jaCarregouHTML) {
                $compile($("#modalLoader").contents())($scope);
                $scope.$apply()
            } else
                $scope.componenteLoader.progressBar.progressInfo = "";
            $scope.componenteAtual[nomeFunc](config)
        }
    }
        ;
    $scope.countModalPush = 0;
    $scope.dataPush = [];
    $scope.renderModalPushMSG = function () {
        let modal = document.getElementById("correspondencia_modal");
        if (modal === null) {
            if ($scope.countModalPush !== 0)
                return;
            $scope.countModalPush++;
            let templateUrl = $sce.getTrustedResourceUrl(RemoteURL + "objetos/modal_correspondencia.html");
            cachedCSS("objetos/modal_correspondencia.css");
            cachedScript2("objetos/modal_correspondencia.js");
            $("#ui_view").after(`<div id="modalCorrespondencia"><div>`);
            $compile($.get(templateUrl, function (data) {
                $("#modalCorrespondencia").html(data).contents();
                $compile($("#correspondencia_modal").contents())($scope);
                $scope.$apply();
                let coordenada = $(".topbar-right .topbar-btns .mensagem").offset();
                coordenada.left = coordenada.left + 15 + "px";
                $(".correspondencia_modal").css({
                    "width": "0",
                    "height": "0",
                    "left": coordenada.left,
                    "top": "32px",
                    "transition": "1s"
                });
                if ($("header.topbar").hasClass("down_template_download") && $("body").hasClass("down_template_download"))
                    $(".correspondencia_modal").css({
                        "width": "0",
                        "height": "0",
                        "left": coordenada.left,
                        "top": "110px",
                        "transition": "1s"
                    });
                if (device.platform == "iOS")
                    document.querySelector(".correspondencia_modal .cm_header").style.setProperty("height", "calc(50px + var(--sat))")
            }).fail(function (error) {
                modal = document.getElementById("correspondencia_modal");
                if (modal === null)
                    $scope.countModalPush = 0;
                throw `Carregamento do html do push falhou...\n\n                           Error: ${error}`;
            }))($scope)
        }
    }
        ;
    $scope.renderModalPastaTransfere = function () {
        let modal = document.getElementById("modal_diretorio_arquivos");
        if (modal === null) {
            let templateUrl = $sce.getTrustedResourceUrl(RemoteURL + "objetos/diretorio_transferencia.html");
            $("#ui_view").after(`<div id="container_diretorio_arquivos"><div>`);
            $compile($.get(templateUrl, function (data) {
                $("#container_diretorio_arquivos").html(data).contents();
                $compile($("#modal_diretorio_arquivos").contents())($scope);
                $scope.$apply()
            }).fail(function (error) {
                modal = document.getElementById("modal_diretorio_arquivos");
                if (modal === null)
                    $scope.countModalPush = 0;
                throw `Carregamento do html do push falhou...\n\n                           Error: ${error}`;
            }))($scope)
        }
    }
        ;
    $scope.renderModalAbreWebcam = function (param_1, param_2) {
        let modal = document.getElementById("webcam_modal");
        function executaFuncao(param_1, param_2) {
            if (param_2 != undefined)
                $scope[param_1][param_2]();
            else
                $scope[param_1]()
        }
        async function espera(count = 0, resolve, reject) {
            modal = await document.getElementById("webcam_modal");
            if (count == 10)
                reject();
            if (modal !== null)
                resolve(true);
            else {
                count += 1;
                espera(count)
            }
        }
        if (modal === null) {
            let templateUrl = $sce.getTrustedResourceUrl(RemoteURL + "objetos/webcam_modal.html");
            cachedCSS("objetos/webcam_modal.css");
            $("#ui_view").after(`<div id="webcam_perm_modal"><div>`);
            $compile($.get(templateUrl, function (data) {
                $("#webcam_perm_modal").html(data).contents();
                $compile($("#webcam_modal").contents())($scope);
                $scope.$apply();
                let esperaPromise = new Promise((resolve, reject) => {
                    espera(0, resolve, reject)
                }
                );
                esperaPromise.then((resultado) => {
                    if (resultado)
                        executaFuncao(param_1, param_2)
                }
                ).catch((err) => {
                    console.log(err, "erro ao carregar a modal");
                    console.log("Não carregou a modal...")
                }
                )
            }).fail(function (error) {
                modal = document.getElementById("modal_diretorio_arquivos");
                if (modal === null)
                    $scope.countModalPush = 0;
                throw `Carregamento do html do push falhou...\n\n                           Error: ${error}`;
            }))($scope)
        } else
            executaFuncao(param_1, param_2)
    }
        ;
    $scope.countModalCloudflare = 0;
    $scope.renderModalPermCloudflare = function () {
        let modal = document.getElementById("modal-cloudflare");
        function abrirFecharModal() {
            if ($("#modal-cloudflare").css("display") === "block")
                $("#modal-cloudflare").css("display", "none");
            else
                $("#modal-cloudflare").css("display", "block")
        }
        async function espera(count = 0, resolve, reject) {
            modal = await document.getElementById("modal-cloudflare");
            if (count == 10)
                reject();
            if (modal !== null)
                resolve(true);
            else {
                count += 1;
                espera(count)
            }
        }
        if (modal === null) {
            let templateUrl = $sce.getTrustedResourceUrl(RemoteURL + "cloudflare.html");
            $("#ui_view").after(`<div id="modal_perm_cloudflare"><div>`);
            $compile($.get(templateUrl, function (data) {
                $("#modal_perm_cloudflare").html(data).contents();
                $compile($("#modal-cloudflare").contents())($scope);
                $scope.$apply();
                let esperaPromise = new Promise((resolve, reject) => {
                    espera(0, resolve, reject)
                }
                );
                esperaPromise.then((resultado) => {
                    if (resultado)
                        abrirFecharModal()
                }
                ).catch((err) => {
                    console.log("Não carregou a modal...")
                }
                )
            }).fail(function (error) {
                modal = document.getElementById("modal_diretorio_arquivos");
                if (modal === null)
                    $scope.countModalCloudflare = 0;
                throw `Carregamento do html da permissão do Cloudflare falhou...\n\n                           Error: ${error}`;
            }))($scope);
            scop.$apply();
            abrirFecharModal()
        }
    }
        ;
    $scope.set_var_arq_foi_compartilhado = function () {
        $scope.arq_foi_compartilhado = false
    }
        ;
    $scope.tratamentoParaFotoArquivos = function (campo, idForm = "form1", caminho, funcoes) {
        let changeSize = [];
        for (let i = 0; i < $scope.formData[campo].length; i++)
            changeSize[i] = new Promise(function (resolve, reject) {
                if (typeof $scope.componenteAtual.txtBrowse[i].eblob === "undefined")
                    $scope.componenteAtual.txtBrowse[i].eblob = true;
                let re_image = /.jpg$|.png$|.jpeg$|.gif$/;
                let re_arquivo = /.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/;
                let re_pdf = /.pdf$/;
                let re_link = /^(http:\/\/www\.|https:\/\/www\.|http:\/\/|https:\/\/)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/gm;
                if (String($scope.componenteAtual.txtBrowse[i].name).toLowerCase().search(re_image) !== -1) {
                    $scope.formData["eFoto_" + i] = 1;
                    if (!$scope.componenteAtual.txtBrowse[i].eblob)
                        $scope.transformToBlob($scope.formData[campo][i]["localURL"], i, resolve, reject);
                    else if ($scope.componenteAtual.semTratamentoFoto) {
                        $scope.formData["txtBrowse_" + i] = $scope.componenteAtual.txtBrowse[i];
                        resolve($scope.formData)
                    } else {
                        this.baseUrl = "";
                        $scope.blobToBase64($scope.componenteAtual.txtBrowse[i]).then((result) => {
                            $scope.resizeImage(result, "retornoDaResizeImage", i, resolve, reject, 1)
                        }
                        ).catch((error) => {
                            reject(error)
                        }
                        )
                    }
                } else if (typeof $scope.componenteAtual.txtBrowse[i].name !== "undefined" && $scope.componenteAtual.txtBrowse[i].name.toLowerCase().search(re_arquivo) !== -1) {
                    $scope.formData["eFoto_" + i] = 0;
                    if (!$scope.componenteAtual.txtBrowse[i].eblob)
                        $scope.transformToBlob($scope.formData[campo][i]["localURL"], i, resolve, reject);
                    else {
                        $scope.formData[campo + "_" + i] = $scope.componenteAtual.txtBrowse[i];
                        if ($scope.componenteAtual.txtBrowse[i].size > 2E6) {
                            reject("arquivo grande");
                            $scope.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.")
                        } else {
                            $scope.componenteLoader.count_progress++;
                            if ($scope.componenteLoader.cancelarProcesso === true)
                                reject("cancelamento");
                            resolve($scope.formData)
                        }
                    }
                } else if (typeof $scope.componenteAtual.txtBrowse[i].name !== "undefined" && $scope.componenteAtual.txtBrowse[i].name.toLowerCase().search(re_pdf) !== -1) {
                    $scope.formData["eFoto_" + i] = 0;
                    if (!$scope.componenteAtual.txtBrowse[i].eblob)
                        $scope.transformToBlob($scope.formData[campo][i]["localURL"], i, resolve, reject);
                    else if ($scope.componenteAtual.txtBrowse[i].size > 15E6) {
                        reject("arquivo grande");
                        $scope.mensagemDeErroEmModal("O pdf tem mais de 15MB, tente um menor.")
                    } else {
                        $scope.componenteLoader.count_progress++;
                        if ($scope.componenteLoader.cancelarProcesso === true)
                            reject("cancelamento");
                        $scope.formData[campo + "_" + i] = $scope.componenteAtual.txtBrowse[i];
                        resolve($scope.formData)
                    }
                } else if (typeof $scope.componenteAtual.txtBrowse[i] === "string") {
                    if ($scope.componenteAtual.txtBrowse[i].replace(/@º@ª/g, "%").search(re_link) == -1)
                        reject("link invalido");
                    $scope.formData["eFoto_" + i] = 2;
                    $scope.formData[campo + "_" + i] = $scope.componenteAtual.txtBrowse[i].replace(/\./g, "@1@2");
                    $scope.componenteLoader.count_progress++;
                    if ($scope.componenteLoader.cancelarProcesso === true)
                        reject("cancelamento");
                    resolve($scope.formData)
                } else {
                    $scope.mensagemDeErroEmModal("\r\n                        O formato de arquivo é invalido. Por favor, \r\n                        tente arquivos que terminam com essas extensões: .jpg, .jpeg, .png, .docx, .pdf ou .xlsx");
                    reject("formato invalido")
                }
            }
            );
        Promise.all(changeSize).then(function () {
            delete $scope.formData[campo];
            $scope.ajaxForm($scope.formData, campo, funcoes)
        }).catch(function (err) {
            if (err === "cancelamento")
                $scope.renderModalLoader();
            if (err === "formato invalido") {
                let form1 = angular.element(document.getElementById(idForm)).scope()[idForm];
                form1.$arqSemPermissao = true;
                setTimeout(function () {
                    form1.$arqSemPermissao = false
                }, 5E3)
            }
            if (err === "link invalido") {
                let form1 = angular.element(document.getElementById(idForm)).scope()[idForm];
                form1.$linkInvalido = true;
                setTimeout(function () {
                    form1.$linkInvalido = false
                }, 5E3)
            }
            if (err === "arquivo grande") {
                $scope.$maxSize = true;
                setTimeout(function () {
                    $scope.$maxSize = false
                }, 5E3)
            } else {
                console.log(err, "Error na tratamentoParaFotoArquivos");
                $scope.mensagemDeErroEmModal("Não foi possível enviar o arquivo. Certifique que o mesmo não esteja corrompido.")
            }
            $scope.renderModalLoader();
            $scope.hideLoaderMain = true;
            $scope.busy = false;
            $scope.$apply()
        })
    }
        ;
    $scope.tratamentoParaFotoArquivosOcorrencias = function (campo, fotoSize, caminho, funcoes) {
        let changeSize = [];
        for (let i = 0; i < $scope.formData[campo].length; i++)
            changeSize[i] = new Promise(function (resolve, reject) {
                if (typeof $scope.componenteAtual.txtBrowse[i].eblob === "undefined")
                    $scope.componenteAtual.txtBrowse[i].eblob = true;
                let re_image = /.jpg$|.png$|.jpeg$|.gif$/;
                if ($scope.componenteAtual.txtBrowse[i].name.toLowerCase().search(re_image) !== -1) {
                    $scope.formData["eFoto_" + i] = 1;
                    if (!$scope.componenteAtual.txtBrowse[i].eblob)
                        $scope.transformToBlob($scope.formData[campo][i]["localURL"], i, resolve, reject);
                    else
                        $scope.resizeImage(document.getElementById(caminho + i).src, "retornoDaResizeImage", i, resolve, reject)
                } else {
                    $scope.mensagemDeErroEmModal("\r\n                        O formato de arquivo é invalido. Por favor, \r\n                        tente arquivos que terminam com essas extensões: .jpg, .jpeg, .png, .docx, .pdf ou .xlsx");
                    reject("formato invalido")
                }
            }
            );
        Promise.all(changeSize).then(function () {
            delete $scope.formData[campo];
            $scope.ajaxForm($scope.formData, campo, funcoes)
        }).catch(function (err) {
            $scope.renderModalLoader();
            if (err === "cancelamento")
                $scope.renderModalLoader();
            if (err === "formato invalido") {
                let form1 = angular.element(document.getElementById("form1")).scope().form1;
                form1.$arqSemPermissao = true;
                setTimeout(function () {
                    form1.$arqSemPermissao = false
                }, 5E3)
            }
            if (err === "arquivo grande") {
                $scope.$maxSize = true;
                setTimeout(function () {
                    $scope.$maxSize = false
                }, 5E3)
            } else {
                console.log(err, "Error na tratamentoParaFotoArquivos");
                $scope.mensagemDeErroEmModal("Não foi possível enviar o arquivo. Certifique que o mesmo não esteja corrompido.")
            }
            $scope.renderModalLoader();
            $scope.hideLoaderMain = true;
            $scope.busy = false;
            $scope.$apply()
        })
    }
        ;
    $scope.transformToBlob = (link, index, resolve, reject) => {
        window.resolveLocalFileSystemURL(link, (fileEntry) => {
            fileEntry.file((cordovaFile) => {
                let reader = new FileReader;
                let re_arquivo = /^text|^application|.pdf$|.txt$|.doc$|.docx$|.odt$|.xls$|.xlsx$|.ods$/;
                let re_image = /^image/;
                reader.onerror = (error) => {
                    throw `Problema ao tranformar o link local em blob. Error: ${error}`;
                }
                    ;
                reader.onloadend = (data) => {
                    let blob = new Blob([reader.result], {
                        type: cordovaFile.type
                    });
                    if (re_image.test(cordovaFile.type))
                        if ($scope.componenteAtual.semTratamentoFoto) {
                            $scope.formData["txtBrowse_" + index] = blob;
                            resolve($scope.formData)
                        } else if (indexver > 3)
                            $scope.resizeImage(URL.createObjectURL(blob), "retornoDaResizeImage", index, resolve, reject);
                        else
                            $scope.resizeImage(link, "retornoDaResizeImage", index, resolve, reject);
                    if (re_arquivo.test(cordovaFile.name)) {
                        let type = "application/octet-stream";
                        if (typeof cordovaFile.type == "string")
                            type = cordovaFile.type;
                        blob = new Blob([reader.result], {
                            type: type
                        });
                        blob.name = cordovaFile.name;
                        blob.lastModifiedDate = new Date;
                        $scope.formData["txtBrowse_" + index] = blob;
                        if (blob.type == "application/pdf" && blob.size < 1536E4)
                            resolve($scope.formData);
                        else if (blob.size > 2E6) {
                            $scope.mensagemDeErroEmModal("O arquivo está muito grande, tente com um arquivo menor que 2MB.");
                            reject(`arquivo grande`)
                        } else {
                            $scope.componenteLoader.count_progress++;
                            if ($scope.componenteLoader.cancelarProcesso === true)
                                reject("cancelamento");
                            resolve(scop.formData)
                        }
                    }
                }
                    ;
                reader.readAsArrayBuffer(cordovaFile)
            }
            )
        }
            , (err) => {
                $scope.renderModalLoader();
                reject("error")
            }
        )
    }
        ;
    $scope.retornoDaResizeImage = (canvas, index, resolve, reject, qual = .8) => {
        return canvas.toBlob((blob) => {
            blob.lastModifiedDate = new Date;
            blob.name = "upload_image_" + generateUUID() + ".jpeg";
            blob.type = "image/jpeg";
            $scope.formData["txtBrowse_" + index] = blob;
            if (blob.size > 2E6)
                $scope.resizeImage(canvas.toDataURL("image/jpeg", .8), "retornoDaResizeImage", index, resolve, reject, .1);
            else {
                $scope.componenteLoader.count_progress++;
                if ($scope.componenteLoader.cancelarProcesso === true)
                    reject("cancelamento");
                resolve(scop.formData)
            }
        }
            , "image/jpeg", qual)
    }
        ,
        $scope.resizeImage = (url, retorno, index, resolve, reject, qual = .8) => {
            let image = new Image;
            image.src = url;
            let canvas = document.createElement("canvas");
            let context = canvas.getContext("2d");
            let obj = {};
            obj.parametro = 1500;
            obj.novaRazao = 1;
            if (image.naturalHeight + image.naturalWidth > obj.parametro)
                obj.novaRazao = obj.parametro / (image.naturalWidth + image.naturalHeight);
            image.onerror = (error) => {
                reject(error);
                throw `Ocorreu um erro ao mexer na foto.`;
            }
                ;
            image.onload = () => {
                canvas.width = image.naturalWidth * obj.novaRazao;
                canvas.height = image.naturalHeight * obj.novaRazao;
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                $scope[retorno](canvas, index, resolve, reject, qual)
            }
        }
        ;
    $scope.ajaxForm = function (form, campo, funcoes) {
        try {
            $scope.componenteLoader.progressBar.set(0, "");
            $scope.componenteLoader.msnLoader = "Enviando";
            $scope.uploadFoto = $scope.$upload.upload({
                url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                method: "POST",
                data: form,
                crossDomain: true,
                xhrFields: {
                    withCredentials: true
                },
                disableProgress: false
            });
            $scope.uploadFoto.then(function (response) {
                let tmpDados = JSON.parse(JSON.stringify(response.data), $scope.formatarDataExec);
                response.data = tmpDados;
                $scope.arq_foi_compartilhado = false;
                $scope.update_to_file = [];
                $scope.componenteLoader.progressBar.set(100, "");
                $scope.uploadFoto = function () {
                    return
                }();
                $scope.hideLoaderMain = true;
                $("#contatoModal").modal("hide");
                for (var item in response.data) {
                    scop.novaDados[item] = response.data[item];
                    scop.dados[item] = response.data[item]
                }
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    setTimeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else {
                    if ($scope.dados.ALERTA) {
                        $scope.alertShowAll = true;
                        $scope.panel = $scope.dados.ALERTA.PANEL;
                        if ($scope.dados.ALERTA.MODAL == "0")
                            angular.element("#modalResposta").modal("show");
                        $scope.cleanParamData(0, null, "txtBrowse");
                        $scope.cleanParamData(1, null, "dados");
                        try {
                            if (funcoes !== undefined)
                                for (i in funcoes)
                                    $scope.componenteAtual[funcoes[i]]()
                        } catch (error) {
                            $scope.renderModalLoader();
                            throw new Error(`Error ao executar bateria de funções...\n${error}`);
                        }
                        if (campo.length > 0)
                            $scope.cleanAllDadosParam("formData", campo + "_")
                    }
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                        $window.scrollTo(0, 0);
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.STARTDATE == "1")
                        $scope.startDate();
                    rating();
                    if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $scope.dados.CONTROLE.STATUS = 1;
                        $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        $scope.promptReload = false;
                        $scope.alertShowAll = false;
                        $scope.modalAlertShow = true
                    }
                }
            }, function (resp) {
                if (resp.status !== 200) {
                    $scope.renderModalLoader();
                    $scope.uploadFoto = function () {
                        return
                    }();
                    $scope.errRetInt(resp)
                }
            }, function (evt) {
                $scope.componenteLoader.aparecerLoader = true;
                $scope.componenteLoader.progressBar.set(parseInt(60 * evt.loaded / evt.total), "");
                if (parseInt(60 * evt.loaded / evt.total) >= 50)
                    $scope.componenteLoader.bloquearCancelar = true;
                if (parseInt(60 * evt.loaded / evt.total) === 60)
                    $scope.componenteLoader.processoCold()
            }).catch(function (responseError) {
                $scope.renderModalLoader();
                $scope.hideLoaderMain = true;
                $scope.uploadFoto = function () {
                    return
                }();
                $scope.errRetInt(responseError)
            }),
                function (response) {
                    $scope.renderModalLoader();
                    $scope.busy = true;
                    $scope.uploadFoto = function () {
                        return
                    }();
                    $scope.formErrorJs({
                        stack: "Error na função ajaxForm",
                        message: "Error na função ajaxForm"
                    });
                    $scope.errRet(true)
                }
        } catch (error) {
            $scope.renderModalLoader();
            $scope.uploadFoto = function () {
                return
            }();
            $scope.formErrorJs(error);
            $scope.errRet(true)
        }
    }
        ;
    $scope.ajaxFormComponentes = function (form, campo, funcoes) {
        try {
            $scope.uploadFoto = $scope.$upload.upload({
                url: RemoteURL + "inicio.cfm?instance=" + dbCryptoINS,
                method: "POST",
                data: form,
                crossDomain: true,
                xhrFields: {
                    withCredentials: true
                },
                disableProgress: false
            });
            $scope.uploadFoto.then(function (response) {
                $scope.hideLoaderMain = true;
                $("#contatoModal").modal("hide");
                for (var item in response.data)
                    $scope.dados[item] = response.data[item];
                $scope.busy = false;
                $scope.loaded = true;
                if ($scope.dados.CONTROLE.STATUS === 0 && $scope.dados.CONTROLE.REDIRECIONA === 1)
                    setTimeout(function () {
                        $window.location = $scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                    }, 3E3);
                else {
                    if ($scope.dados.ALERTA) {
                        $scope.alertShowAll = true;
                        $scope.panel = $scope.dados.ALERTA.PANEL;
                        if ($scope.dados.ALERTA.MODAL == "0")
                            angular.element("#modalResposta").modal("show");
                        $scope.cleanParamData(0, null, "txtBrowse");
                        $scope.cleanParamData(1, null, "dados");
                        try {
                            if (funcoes !== undefined)
                                for (i in funcoes)
                                    $scope.componenteAtual[funcoes[i]]()
                        } catch (error) {
                            console.log(error)
                        }
                        if (campo.length > 0)
                            $scope.cleanAllDadosParam("formData", campo + "_")
                    }
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.MODAL == "1")
                        $window.scrollTo(0, 0);
                    if ($scope.dados.ALERTA && $scope.dados.ALERTA.STARTDATE == "1")
                        $scope.startDate();
                    if (response.data.CONTROLE && response.data.CONTROLE.RESPOSTA && response.data.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                        $scope.dados.CONTROLE.STATUS = 1;
                        $scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                        $scope.promptReload = false;
                        $scope.alertShowAll = false;
                        $scope.modalAlertShow = true
                    }
                }
            }).catch(function (responseError) {
                $scope.hideLoaderMain = true;
                $scope.errRetInt(responseError)
            }),
                function (response) {
                    $scope.busy = true;
                    $scope.formErrorJs({
                        stack: "Error na função ajaxFormComponentes",
                        message: "Error na função ajaxFormComponentes"
                    });
                    $scope.errRet(true)
                }
        } catch (error) {
            $scope.formErrorJs(error);
            $scope.errRet(true)
        }
    }
        ;
    $scope.retornaBase64 = async function (path) {
        let promiseBase = async function () {
            return await new Promise((resolve, reject) => {
                window.resolveLocalFileSystemURL(path, function (dir) {
                    dir.file((file) => {
                        const reader = new FileReader;
                        reader.onerror = function (error) {
                            console.log(error)
                        }
                            ;
                        reader.onloadend = function () {
                            resolve(reader.result)
                        }
                            ;
                        reader.readAsDataURL(file)
                    }
                    )
                })
            }
            )
        };
        return await promiseBase().then((r) => {
            return r
        }
        )
    }
        ;
    $scope.filterPlatformDiretorioTransfere = function () {
        return $scope.info_como_import_arq.filter((elem) => elem.S_O === device.platform)
    }
        ;
    $scope.timeout = $timeout;
    $scope.esperaDataServidor = async function (count = 0) {
        try {
            $scope.busy = true;
            var dataNoServidor = await $scope.dados.DATASERVIDOR;
            if (dataNoServidor !== undefined) {
                $scope.componenteAtual.dataInicio = await dataNoServidor[0].DTATUAL;
                $scope.busy = false;
                $scope.timeout(() => {
                    $scope.$apply()
                }
                    , 1E3)
            } else {
                $scope.busy = false;
                count += 1;
                if (count === 20)
                    throw "Connection timeout...";
                $scope.esperaDataServidor(count)
            }
        } catch (err) {
            $scope.busy = false;
            throw "Error: " + err;
        }
    }
        ;
    $scope.executaDadosParalelo = async function (lista) {
        const tarefas = lista.map($scope.esperaDadosChamada);
        const resultados = await Promise.all(tarefas).catch((err) => {
            $scope.busy = false
        }
        );
        let counter = 0;
        try {
            resultados.forEach((x) => {
                try {
                    console.log("Executou...")
                } catch (error) {
                    $scope.busy = false;
                    $scope.timeout(() => {
                        $scope.$apply()
                    }
                        , 500)
                }
            }
            )
        } catch (error) {
            $scope.busy = false;
            $scope.timeout(() => {
                $scope.$apply()
            }
                , 500)
        }
    }
        ;
    $scope.esperaDadosChamada = async function (lista, count = 0) {
        try {
            $scope.busy = true;
            try {
                const dado = await $scope.dados[lista.nDado];
                if (dado !== undefined)
                    try {
                        $scope.componenteAtual[lista.nVar] = await dado;
                        $scope.busy = false;
                        $scope.timeout(() => {
                            $scope.$apply()
                        }
                            , 500)
                    } catch (error) {
                        $scope.busy = false;
                        $scope.timeout(() => {
                            $scope.$apply()
                        }
                            , 500)
                    }
                else {
                    $scope.busy = false;
                    count += 1;
                    if (count === 200)
                        throw "Connection timeout...";
                    $scope.esperaDadosChamada(lista, count)
                }
            } catch (error) {
                $scope.busy = false;
                $scope.timeout(() => {
                    $scope.$apply()
                }
                    , 500)
            }
        } catch (err) {
            $scope.busy = false;
            $scope.timeout(() => {
                $scope.$apply()
            }
                , 500);
            throw "Error: " + err;
        }
    }
        ;
    $scope.esperaTarefaDemanda = async function (count = 0) {
        try {
            $scope.busy = true;
            var tarefas = await $scope.dados.TIPO_TAREFA;
            var demandas = await $scope.dados.TIPO_DEMANDA;
            if (tarefas !== undefined && demandas !== undefined) {
                $scope.componenteAtual.combo_tarefa = await tarefas;
                $scope.componenteAtual.combo_demanda = await demandas;
                $scope.busy = false;
                $scope.timeout(() => {
                    $scope.$apply()
                }
                    , 1E3)
            } else {
                $scope.busy = false;
                count += 1;
                if (count === 20)
                    throw "Connection timeout...";
                $scope.esperaTarefaDemanda(count)
            }
        } catch (err) {
            $scope.busy = false;
            throw "Error: " + err;
        }
    }
        ;
    $scope.root = $rootScope;
    $scope.espera_dom = false;
    $scope.$utilsService = $utilsService;
    $scope.blobToBase64 = function (blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader;
            if (blob.localURL)
                delete blob.localURL;
            reader.onloadend = function (data) {
                resolve(reader.result)
            }
                ;
            reader.readAsDataURL(blob);
            reader.onerror = function (error) {
                reject(error)
            }
        }
        )
    }
        ;
    $scope.acaoFormularioLimpeza = function (form0, campo, valor) {
        if (typeof form0[campo] !== "undefined") {
            form0[campo].$$lastCommittedViewValue = undefined;
            form0[campo].$$rawModelValue = undefined;
            form0[campo].$dirty = false;
            form0[campo].$pristine = true;
            form0[campo].$touched = false;
            form0[campo].$untouched = true;
            form0[campo].$viewValue = valor;
            form0[campo].$valid = false;
            form0[campo].$invalid = true;
            form0[campo].$render()
        }
    }
        ;
    $scope.resetVarsFormularios = function (painel, lista = []) {
        let form0 = angular.element(document.getElementById(painel)).scope()[painel];
        console.log("iniciou a resetarsFormularios", form0);
        if (typeof $scope.componenteAtual[painel] === "undefined")
            return;
        let formVars = Object.keys($scope.componenteAtual[painel]);
        let parametroFinal = Object.keys(formVars).length - 2;
        lista.push("memValores");
        formVars = formVars.filter((value, index, arr) => {
            if (!lista.includes(value)) {
                $scope.componenteAtual[painel][value] = $scope.componenteAtual[painel]["memValores"][index];
                $scope.acaoFormularioLimpeza(form0, value, $scope.componenteAtual[painel][value]);
                if (parametroFinal === index)
                    $timeout(() => {
                        $scope.$apply()
                    }
                    )
            }
        }
        )
    }
        ;
    $scope.formataData = function (data) {
        let dataEscolhida = "";
        let padrao1 = /([1-9]|(0[1-9])|(1[0-9])|(2[0-9])|(3[0-1]))\/((0[1-9])|(1[0-2]))\/[0-9]{4}/;
        let padrao2 = /([1-9]|(0[1-9])|(1[0-9])|(2[0-9])|(3[0-1]))\/((0[1-9])|(1[0-2]))\/[0-9]{4} ([0-9]|(0[0-9])|(1[0-9])|(2[0-3])):((0[0-9])|(1[0-9])|(2[0-9])|(3[0-9])|(4[0-9])|(5[0-9]))/;
        if (!padrao1.test(data))
            return dataEscolhida;
        if (!padrao1.test(data) && !padrao2.test(data))
            return dataEscolhida;
        let dia = data.split("/")[0];
        let mes = data.split("/")[1];
        let ano = data.split("/")[2].split(" ")[0];
        let hora = 0;
        let min = 0;
        if (padrao2.test(data)) {
            hora = data.split("/")[2].split(" ")[1].split(":")[0];
            min = data.split("/")[2].split(" ")[1].split(":")[1]
        }
        dataEscolhida = new Date(ano, Number(mes) - 1, dia, hora, min);
        return dataEscolhida
    }
});
app.filter("dataBR", function () {
    return function (data) {
        return scop.formataData(data).toLocaleDateString("pt-BR")
    }
});
app.filter("dataHora", function () {
    return function (data) {
        return scop.formataData(data).toLocaleTimeString("pt-BR").slice(0, 5)
    }
});
app.filter("dataCurta", function () {
    return function (data) {
        return moment(data).format("MMM DD").toUpperCase()
    }
});
app.filter("dataCurtaAjustada", function () {
    return function (data) {
        console.log("qual é a data", data);
        return moment(scop.formataData(data)).format("MMM DD").toUpperCase()
    }
});
app.filter("dataCompleta", function () {
    return function (data) {
        return data.toLocaleDateString("pt-BR") + " " + data.toLocaleTimeString("pt-BR").slice(0, 5)
    }
});
app.directive("anivBr", ["$timeout", "$parse", function ($timeout, $parse) {
    return {
        restrict: "AE",
        require: "ngModel",
        link: function (scope, elem, attrs, ngModel) {
            const brc_regexMascara = /^(([1-9]|(0[1-9])|(1[0-9])|(2[0-9])|(3[0-1]))\/((0[1-9])|(1[0-2]))\/[0-9]{4})$/;
            const brc_separaNumero = /^([0-9]{0,2})([0-9]{0,2})([0-9]{0,4})$/;
            const eValido = function (valor) {
                if (brc_regexMascara.test(valor))
                    ngModel.$setValidity("dataBr", true);
                else
                    ngModel.$setValidity("dataBr", false)
            };
            const tratamentoView = function (valor) {
                if (valor.toString().length > 10)
                    valor = valor.toString().slice(0, 10);
                eValido(valor);
                let valorTratado = valor.toString().replace(/\-/, "");
                valorTratado = valorTratado.replace(/\//g, "");
                valorTratado = valorTratado.toString().replace(/[^0-9,^\(\d,^\d\),\s].*/, "");
                let valorAFormatar = valorTratado.match(brc_separaNumero);
                let valorFinal = "";
                if (valorAFormatar) {
                    if (valorAFormatar[1].length > 0)
                        valorFinal = valorFinal + valorAFormatar[1];
                    if (valorAFormatar[2].length > 0)
                        valorFinal = valorFinal + "/" + valorAFormatar[2];
                    if (valorAFormatar[3].length > 0)
                        valorFinal = valorFinal + "/" + valorAFormatar[3]
                }
                ngModel.$setViewValue(valorFinal);
                ngModel.$render();
                return valorFinal
            };
            ngModel.$parsers.push(tratamentoView)
        }
    }
}
]);
app.directive("telefoneBr", ["$timeout", "$parse", function ($timeout, $parse) {
    return {
        restrict: "AE",
        require: "ngModel",
        link: function (scope, elem, attrs, ngModel) {
            const _TEL = /\([0-9]{2}\) ([0-9]{4}|[0-9]{5})\-[0-9]{4}/;
            const eValido = function (valor) {
                if (_TEL.test(valor))
                    ngModel.$setValidity("tel", true);
                else
                    ngModel.$setValidity("tel", false)
            };
            const tratamentoString = function (value) {
                if (!value || value.length == 0)
                    return "";
                value = value.toString().replace(/[^0-9].*/, "");
                if (value.toString().length > 11)
                    value = value.toString().slice(0, 11);
                let regexNum = /^([0-9]{0,2})([0-9]{0,4})([0-9]{0,4}$)/;
                if (value.toString().length == 11)
                    regexNum = /^([0-9]{0,2})([0-9]{0,5})([0-9]{0,4}$)/;
                let telNum = value.toString().match(regexNum);
                if (telNum) {
                    let inicio = "";
                    if (telNum[1] && telNum[1].length > 0)
                        inicio = "(" + telNum[1];
                    let meio1 = "";
                    if (telNum[2] && telNum[2].length > 0) {
                        let parenteses = "";
                        if (value.toString() >= 2)
                            parenteses = ") ";
                        meio1 = parenteses + telNum[2]
                    }
                    let final = "";
                    if (telNum[3] && telNum[3].length > 0)
                        final = "-" + telNum[3];
                    ngModel.$setViewValue(inicio + meio1 + final);
                    ngModel.$render();
                    return inicio + meio1 + final
                }
            };
            ngModel.$parsers.push(function (value) {
                value = value.toString().replace(/[^0-9,^\(\d,^\d\),\s,^\-].*/, "");
                eValido(value);
                if (value.toString().length == 0)
                    return "";
                if (value.toString().length == 1 && value.toString() != "(")
                    value = "(" + value.toString();
                if (value.toString().length > 15)
                    value = value.toString().slice(0, 15);
                let number = value.toString().match(/^(\([0-9]{0,2}\)?) ?([0-9]{0,4}|[0-9]{0,5}[-]{0,1})([0-9]{0,4}|[0-9]{0,5})$/);
                if (number) {
                    let telNumero = number[1].replace(/\(|\)/g, "") + number[2].replace(/\-/, "") + number[3];
                    if (telNumero.length > 0)
                        telNumero = Number(telNumero);
                    ngModel.$setViewValue(tratamentoString(telNumero));
                    ngModel.$render();
                    return telNumero
                } else {
                    value = value.slice(0, value.length - 1);
                    number = value.toString().match(/^(\([0-9]{0,2}\)?) ?([0-9]{0,4}|[0-9]{0,5}[-]{0,1})([0-9]{0,4}|[0-9]{0,5})$/);
                    let telNumero = Number(number[1].replace(/\(|\)/g, "") + number[2].replace(/\-/, "") + number[3]);
                    ngModel.$setViewValue(tratamentoString(Number(telNumero)));
                    ngModel.$render();
                    return telNumero
                }
            });
            ngModel.$formatters.push(tratamentoString)
        }
    }
}
]);
app.directive("gravarAudio", ["$timeout", function ($timeout) {
    return {
        restrict: "AE",
        transclude: true,
        scope: {},
        templateUrl: RemoteURL + "objetos/botao_gravador.html",
        controller: ["$scope", "$timeout", function gravarAudioController($scope, $timeout) {
            $scope.mostraTexto = false;
            let elemento = document.getElementById("gravador-botao");
            function gravacaoInicio(evento) {
                evento.preventDefault();
                let toque = evento.changedTouches[0];
                $scope.mostraTexto = true;
                $timeout(() => {
                    $scope.$apply()
                }
                )
            }
            function gravacaoFim(evento) {
                evento.preventDefault();
                $scope.mostraTexto = false;
                $timeout(() => {
                    $scope.$apply()
                }
                )
            }
            function gravacaoCancela(evento) {
                let toque = evento.changedTouches[0];
                let posX = toque.pageX;
                let posY = toque.pageY;
                let elemTamanho = Math.round(angular.element(".gravador-cancel").width());
                let telaTamanho = Math.round(scop.widthS * .96);
                if (scop.widthS * .2 <= scop.widthS - posX && elemTamanho == telaTamanho) {
                    $scope.mostraTexto = false;
                    $timeout(() => {
                        $scope.$apply()
                    }
                    )
                }
                evento.preventDefault()
            }
            elemento.addEventListener("touchstart", gravacaoInicio, false);
            elemento.addEventListener("touchend", gravacaoFim, false);
            elemento.addEventListener("touchmove", gravacaoCancela, false)
        }
        ],
        link: function (scope, elem, attrs) {
            cachedCSS("objetos/botao_gravador.css")
        }
    }
}
]);
app.directive("areaTextoEstica", ["$timeout", function ($timeout) {
    return {
        restrict: "A",
        scope: {
            height: "@"
        },
        require: "ngModel",
        link: function (scope, element, attr, ngModel) {
            scope.$watch(function () {
                return ngModel.$modelValue
            }, function (novo) {
                if (novo == undefined || novo.length == 0) {
                    scope.alturaInicial = scope.height;
                    element[0].style.height = "" + scope.alturaInicial + "px"
                }
            });
            scope.alturaInicial = scope.alturaInicial || element[0].style.height;
            let resize = function () {
                element[0].style.height = scope.alturaInicial;
                element[0].style.height = "" + element[0].scrollHeight + "px"
            };
            element.on("input change", resize);
            $timeout(resize, 0)
        }
    }
}
]);
app.directive("execMudancaTela", ["$rootScope", "$timeout", "$parse", function ($rootScope, $timeout, $parse) {
    return {
        restrict: "AE",
        priority: 1,
        scope: {
            executa: "&",
            condicao: "="
        },
        link: function (scope, elem, attrs) {
            scope.$watch("$parent." + attrs.ngShow, function (novo, velho) {
                if (novo == scope.condicao)
                    scope.executa()
            })
        }
    }
}
]);
app.directive("execEsperaTela", ["$rootScope", "$timeout", "$parse", function ($rootScope, $timeout, $parse) {
    return {
        restrict: "AE",
        priority: 1001,
        scope: {
            executa: "&",
            condicao: "="
        },
        link: function (scope, elem, attrs) {
            $rootScope.$watch("$viewContentLoaded", function () {
                scope.$watch("$parent." + attrs.condicao, function (novo, velho) {
                    if (novo)
                        scope.executa()
                })
            })
        }
    }
}
]);
app.directive("popoverTrans", ["$sce", "$compile", "$timeout", "$rootScope", function ($sce, $compile, $timeout, $rootScope) {
    return {
        scope: {
            fn: "&",
            botao: "=",
            seta: "@"
        },
        restrict: "AE",
        priority: 1001,
        link: function (scope, elem, attrs) {
            scope.$parent.componenteAtual.mostraPopover = false;
            if (scope.seta == undefined)
                scope.seta = "esquerda";
            var listaSetas = {
                "esquerda": `<div ng-show='componenteAtual.mostraPopover' class='popover-trans_arrow_esquerda'></div>`,
                "abaixo": `<div ng-show='componenteAtual.mostraPopover' class='popover-trans_arrow_abaixo'></div>`,
                "direita": `<div ng-show='componenteAtual.mostraPopover' class='popover-trans_arrow_direita'></div>`
            };
            var listaClasses = {
                "abaixo": {
                    1: "popover-trans_container__mudanca-baixo",
                    2: "popover-trans_container__mudanca-relative"
                },
                "direita": {
                    1: "popover-trans_container__mudanca-direita",
                    2: "popover-trans_container__mudanca-relative"
                }
            };
            const uuid1 = generateUUID();
            var template;
            function executaPopover() {
                var html = `\n                    <a id="popover-trans-a_${uuid1}" ng-click="componenteAtual.mostraPopover = !componenteAtual.mostraPopover">\n                        ${listaSetas[scope.seta]}\n                        \n                        <div id="popover-trans-container_${uuid1}" class="popover-trans_container" ng-show="componenteAtual.mostraPopover">\n                            <form id="id_form_popover_${uuid1}" class="popover-trans_form">  \n                                <br>\n                                <strong class="font-weight-bold">\n                                    <p>\n                                        Sair desta página e cancelar a transferência?\n                                    </p>\n                                    <p>\n                                        Os arquivos permanecerão disponíveis em: <i class="fas fa-camera" style="font-size: 22px;"></i> e <i class="fas fa-file-alt" style="font-size: 22px;"></i>.\n                                    </p>\n                                </strong>\n                                <br>\n                                <div class="text-center col-12">\n                                    <p>\n                                        <button id="popover-trans_botao_confirma_${uuid1}" class="btn btn-success close_modal_popover_diretorio_transf" type="button" style="padding-left: 16px;padding-right: 16px;">\n                                            SIM\n                                        </button> &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n                                        <button class="btn btn-dark close_popover_diretorio_transf" type="button" aria-hidden="true" style="padding-left: 15px;padding-right: 15px;">\n                                            N&Atilde;O\n                                        </button>\n                                    </p><br>\n                                </div>\n                            </form>\n                        </div>   \n                        ${scope.botao}                 \n                        \n                    </a>`;
                template = $sce.trustAsHtml(html);
                elem.html(template);
                $compile(elem.contents())(scope);
                if (scope.seta !== "esquerda") {
                    angular.element(`#popover-trans-container_${uuid1}`).addClass(listaClasses[scope.seta][1]);
                    angular.element(`#popover-trans-a_${uuid1}`).addClass(listaClasses[scope.seta][2])
                }
                angular.element(`#popover-trans_botao_confirma_${uuid1}`).on("click", function (event) {
                    event.preventDefault();
                    scop.componenteAtual.mostraPopover = false;
                    scope.fn()
                })
            }
            $timeout(() => {
                angular.element(() => {
                    scope.$apply(() => {
                        $timeout(() => {
                            scope.$apply(() => {
                                angular.element(() => {
                                    executaPopover()
                                }
                                )
                            }
                            )
                        }
                        )
                    }
                    )
                }
                )
            }
            )
        }
    }
}
]);
app.directive("ngLoaderCard", ["$rootScope", "$timeout", function ($rootScope, $timeout) {
    return {
        restrict: "AE",
        scope: {
            ancora: "@"
        },
        link: function (scope, elem) {
            let id = scope.ancora;
            if (typeof $rootScope.brc_contaCardsCarregados == "undefined") {
                $rootScope.brc_contaCardsCarregados = 1;
                scope.observadorCard = $rootScope.$watch("brc_contaCardsCarregados", function (novo, velho) {
                    if (typeof novo == "undefined" || novo == 0)
                        $timeout(function () {
                            $rootScope.brc_cardsCarregados = true;
                            $rootScope.$apply()
                        })
                });
                $rootScope.$on("$destroy", function () {
                    scope.observadorCard();
                    scope.observadorCard = null
                })
            } else
                $rootScope.brc_contaCardsCarregados++;
            $rootScope.brc_cardsCarregados = false;
            scope[`eventoLoadCard${id}`] = scope.$on(`cardEstaPronto${id}`, function (evento) {
                $rootScope.brc_contaCardsCarregados--;
                $timeout(() => {
                    scope.$apply()
                }
                )
            });
            scope.$on("$destroy", function () {
                scope[`eventoLoadCard${id}`]()
            });
            $rootScope.$watch("$viewContentLoaded", function (velho, novo) {
                scope.$broadcast(`cardEstaPronto${id}`)
            })
        }
    }
}
]);
app.directive("ngBindBr", ["$sce", "$timeout", "$rootScope", ($sce, $timeout, $rootScope) => {
    return {
        scope: {
            html: "=",
            ancora: "@"
        },
        restrict: "AE",
        link: function (scope, elem) {
            let interScope = angular.element(document.getElementById("AppController")).scope();
            interScope.cardLoader = true;
            var template = $sce.trustAsHtml(scope.html);
            let id = scope.ancora.split("_")[1];
            scope[`oEvento_${id}`] = scope.$on(`estaPronto_${id}`, function (evento) {
                $(scope.ancora).after(template);
                interScope.cardLoader = false;
                $timeout(() => {
                    scope.$apply()
                }
                )
            });
            scope.$on("$destroy", function () {
                scope[`oEvento_${id}`]();
                scope[`oEvento_${id}`] = null
            });
            $rootScope.$watch("$viewContentLoaded", function (velho, novo) {
                scope.$broadcast(`estaPronto_${id}`)
            })
        }
    }
}
]);
app.directive("ngChangeClick", function ($timeout, $rootScope) {
    return {
        restrict: "A",
        require: "ngModel",
        scope: {
            calClick: "&",
            ngModel: "="
        },
        link: function (scope, elem) {
            scope.eventoMonitoraVar = null;
            $rootScope.$watch("$viewContentLoaded", function (velho, novo) {
                scope.eventoMonitoraVar = scope.$watch("ngModel", function (novo, velho) {
                    if (typeof velho !== "undefined" && typeof novo !== "undefined" && novo !== velho)
                        scope.calClick()
                })
            });
            scope.$on("$destroy", function () {
                scope.eventoMonitoraVar();
                scope.eventoMonitoraVar = null
            })
        }
    }
});
app.directive("esperarDom", function () {
    return {
        restrict: "E",
        controller: function ($scope, $element, $utilsService) {
            $scope.$on("$viewContentLoaded", function (event, viewName) {
                $utilsService.observeDomChange($element[0], function () {
                    $scope.$parent.componenteAtual.mudou = true
                })
            })
        }
    }
});
app.directive("nModal", ["$compile", "$templateCache", "$sce", "$templateRequest", "$timeout", ($compile, $templateCache, $sce, $templateRequest, $timeout) => {
    var getTemplate = function (data) {
        var templateUrl = $sce.getTrustedResourceUrl(data);
        return templateUrl
    };
    return {
        scope: {
            data: "=",
            body: "=",
            header: "=",
            footer: "="
        },
        restrict: "E",
        link: function (scope, elem) {
            var templateUrl = getTemplate(scope.data);
            let header = $sce.getTrustedHtml(scope.header);
            let body = $sce.getTrustedHtml(scope.body);
            $templateRequest(templateUrl).then((template) => {
                elem.html(template);
                $compile(elem.contents())(scope);
                $compile(angular.element(".nmodal-header").html(header).contents())(scope);
                $compile(angular.element(".nmodal-body").html(body).contents())(scope)
            }
            ).catch((err) => {
                console.log(err, "error ao trazer o html")
            }
            )
        }
    }
}
]);
app.directive("stringToNumber", function () {
    return {
        require: "ngModel",
        link: function (scope, element, attrs, ngModel) {
            ngModel.$parsers.push(function (value) {
                return "" + value
            });
            ngModel.$formatters.push(function (value) {
                return parseFloat(value)
            })
        }
    }
});
app.directive("linkMascara", ["$timeout", function ($timeout) {
    return {
        restrict: "AE",
        require: "ngModel",
        replace: true,
        link: function (scope, elemento, attrs, ngModel) {
            const VALOR_INICIAL = "https://";
            let REGEX_LIN = new RegExp(/^([h,H][t,T][t,T][p,P]:\/\/www\.|[h,H][t,T][t,T][p,P]:\/\/|[h,H][t,T][t,T][p,P][s,S]:\/\/www\.|[h,H][t,T][t,T][p,P][s,S]:\/\/|ftp:\/\/|ftps:\/\/)[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{2,6}((?!(\.[a-z]{0,1}).*)\b[-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/, "gm");
            scope.model = ngModel.$modelValue;
            scope.acionou = false;
            function ajuste(valor) {
                ngModel.$viewModel = valor;
                ngModel.$setViewValue(valor);
                ngModel.$render();
                return valor
            }
            function valid(valor) {
                if (typeof valor == "string" && valor.match(REGEX_LIN) || valor.length == 0)
                    ngModel.$setValidity("email", true);
                else
                    ngModel.$setValidity("email", false);
                ngModel.$render()
            }
            angular.element(function () {
                if (Number(elemento[0].id.split("_")[1]) == 0)
                    ajuste(VALOR_INICIAL);
                else
                    ajuste("");
                scope.$watch(function () {
                    return ngModel.$modelValue
                }, function (novo) {
                    if (!novo)
                        if (Number(elemento[0].id.split("_")[1]) != 0)
                            ajuste("");
                    if (!scope.acionou && Number(elemento[0].id.split("_")[1]) == 0 && novo.length == 0)
                        ajuste(VALOR_INICIAL);
                    valid(novo);
                    scope.model = novo;
                    if (!scope.acionou && novo == "h")
                        ajuste("https://");
                    if (!scope.acionou && novo == "f")
                        ajuste("ftp://")
                });
                elemento.on("keydown keypress", function (evento) {
                    if (evento.keyCode != 8)
                        scope.acionou = false;
                    else
                        scope.acionou = true
                })
            })
        }
    }
}
]);
app.directive("addHtml", function () {
    return {
        restrict: "E",
        replace: true,
        scope: {},
        transclude: true,
        templateUrl: function (elem, attrs) {
            return RemoteURL + attrs.templateUrl
        }
    }
});
app.directive("telaConvite", function () {
    return {
        templateUrl: RemoteURL + "acessos/BR264_acesso_corpo_convite.html"
    }
});
app.directive("telaConvitePreview", function () {
    return {
        templateUrl: RemoteURL + "agenda/BR222_agenda_locacao_corpo_convite.html"
    }
});
app.directive("telaDiretorioArc", function () {
    return {
        templateUrl: RemoteURL + "objetos/diretorio_transferencia.html"
    }
});
app.directive("correspondenciaModal", function () {
    return {
        templateUrl: RemoteURL + "objetos/modal_correspondencia.html"
    }
});
app.directive("addNew", function ($compile, $http, $templateCache) {
    return {
        restrict: "AE",
        replace: true,
        scope: {
            template: "@"
        },
        link: function (scope, element, attrs) {
            $http.get(scope.template, {
                cache: $templateCache
            }).then(function (result) {
                var template = angular.element(result.data);
                element.append($compile(template)(scope))
            })
        }
    }
});
app.directive("inputSearch", function () {
    return {
        restrict: "A",
        replace: true,
        scope: {
            posicao: "=",
            tempo: "=",
            txtAcao: "=",
            dados: "="
        },
        link: function (scope, el, attr, ctrl) {
            var txtAcao = scope.txtAcao;
            var nome = attr.ngModel;
            var primeiro = nome.substr(0, nome.indexOf("."));
            var string = nome.substr(nome.indexOf(".") + 1);
            var objComplexo = typeof string.split(".")[1] !== "undefined" ? string.split(".")[1] : "";
            var campoDados = attr.dados;
            if (scope.$parent[primeiro][string] === undefined) {
                scope.$parent[primeiro][string] = "";
                campoInput = scope.$parent[primeiro][string]
            }
            function fixData(t) {
                if (scope.$parent.formData.txtBrowse !== undefined) {
                    scope.$parent.paramHeaders.txtBrowse = scope.$parent.formData.txtBrowse;
                    delete scope.$parent.formData.txtBrowse;
                    t = Number(t) + 200;
                    setTimeout(function () {
                        scope.$parent.formData.txtBrowse = scope.$parent.paramHeaders.txtBrowse;
                        scope.$apply()
                    }, t)
                }
            }
            function execSearch(time) {
                var newString = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo] : scope.$parent[primeiro][string];
                let campoQuant = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo].length : scope.$parent[primeiro][string].length;
                setTimeout(function () {
                    let velhoString = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo] : scope.$parent[primeiro][string];
                    if (newString === velhoString && campoQuant !== 0 && scope.naoExecute !== 0) {
                        scope.$parent.formData.txtAcao = txtAcao;
                        if (typeof velhoString == "string")
                            scope.$parent.formData.str_string = velhoString.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                        else
                            scope.$parent.formData.str_string = velhoString;
                        fixData(time);
                        counter = 1;
                        podePesquisar = velhoString;
                        return scope.$parent.formAjax()
                    }
                }, time)
            }
            var posicao = attr.posicao;
            var tempo = attr.tempo;
            var key;
            function ifChanges() {
                if (attr.tempo < 1500)
                    var tempo = 1500;
                else
                    var tempo = attr.tempo;
                let campoQuant = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo].length : scope.$parent[primeiro][string].length;
                if (campoQuant <= Number(posicao)) {
                    if (campoQuant === 0) {
                        delete scope.$parent.dados[campoDados];
                        scope.$apply()
                    }
                    clearTimeout(myInterval);
                    var myInterval = execSearch(tempo)
                } else if (campoQuant === Number(posicao) + 1) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo * 2 / 3);
                    var myInterval = execSearch(tempo)
                } else if (campoQuant === Number(posicao) + 2) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo / 3);
                    var myInterval = execSearch(tempo)
                } else {
                    clearTimeout(myInterval);
                    var myInterval = execSearch(500)
                }
            }
            angular.element("#" + attr.id).on("input", function () {
                scope.naoExecute = 1;
                ifChanges()
            });
            var newString;
            var podePesquisar;
            var counter;
            angular.element("#" + attr.id).on("keypress", function (event) {
                setTimeout(function () {
                    let velhoString = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo] : scope.$parent[primeiro][string];
                    if (podePesquisar !== velhoString && event.keyCode === 13) {
                        scope.naoExecute = 0;
                        scope.$parent.formData.txtAcao = txtAcao;
                        if (typeof velhoString == "string")
                            scope.$parent.formData.str_string = velhoString.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                        else
                            scope.$parent.formData.str_string = velhoString;
                        fixData();
                        podePesquisar = velhoString;
                        counter = 1;
                        return scope.$parent.formAjax()
                    } else
                        counter++
                }, 250)
            })
        }
    }
});
app.directive("campoPesquisa", ["$timeout", function ($timeout) {
    return {
        restrict: "AE",
        replace: true,
        require: "ngModel",
        scope: {
            posicao: "=",
            tempo: "=",
            txtAcao: "=",
            dados: "="
        },
        link: function (scope, el, attr, ctrl) {
            scope.brc_controleTimeout = null;
            function seMudar(valor) {
                if (valor == undefined || valor.length == 0)
                    return;
                let qtdCampo = valor == undefined ? 0 : valor.length;
                let posicao = scope.posicao;
                let tempo = Number(scope.tempo);
                if (tempo < 1500)
                    tempo = 1500;
                if (qtdCampo === Number(posicao) + 1)
                    tempo = Math.floor(tempo * 2 / 3);
                else if (qtdCampo === Number(posicao) + 2)
                    tempo = Math.floor(tempo / 3);
                else
                    tempo = 500;
                scope.$parent.formData.txtAcao = scope.txtAcao;
                if (typeof valor == "string")
                    scope.$parent.formData.str_string = valor.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                else
                    scope.$parent.formData.str_string = valor;
                return scope.$parent.formAjax()
            }
            scope.$watch(function () {
                return ctrl.$modelValue
            }, function (nova) {
                $timeout.cancel(scope.brc_controleTimeout);
                $timeout(function () {
                    scope.brc_controleTimeout = $timeout(function () {
                        if (ctrl.$modelValue !== nova)
                            return;
                        seMudar(nova)
                    }, 950)
                })
            })
        }
    }
}
]);
app.directive("inputSearchNova", function ($timeout, $rootScope) {
    return {
        restrict: "AE",
        replace: true,
        scope: {
            posicao: "=",
            tempo: "=",
            txtAcao: "=",
            dados: "=",
            configExe: "@",
            usarExecute: "="
        },
        link: function (scope, el, attr, ctrl) {
            var txtAcao = scope.txtAcao;
            var nome = attr.ngModel;
            var primeiro = nome.substr(0, nome.indexOf("."));
            console.log("primeiro", primeiro);
            var string = nome.substr(nome.indexOf(".") + 1);
            var objComplexo = typeof string.split(".")[1] !== "undefined" ? string.split(".")[1] : "";
            console.log("string", string);
            var campoDados = attr.dados;
            var configExe = scope.configExe;
            var usarExecute = !!scope.usarExecute ? true : false;
            if (scope.$parent[primeiro][string] === undefined) {
                scope.$parent[primeiro][string] = "";
                campoInput = scope.$parent[primeiro][string]
            }
            function fixData(t) {
                if (scope.$parent.formData.txtBrowse !== undefined) {
                    scope.$parent.componenteAtual.txtBrowse = scope.$parent.formData.txtBrowse;
                    delete scope.$parent.formData.txtBrowse;
                    t = Number(t) + 200;
                    setTimeout(function () {
                        scope.$parent.formData.txtBrowse = scope.$parent.componenteAtual.txtBrowse;
                        scope.$apply()
                    }, t)
                }
            }
            function execSearch(time) {
                console.log("chamou ao entrar na tela");
                var newString = "";
                if (objComplexo.length > 0)
                    newString = scope.$parent[primeiro][string.split(".")[0]][objComplexo];
                else if (!!scope.$parent[primeiro][string])
                    newString = scope.$parent[primeiro][string];
                let campoQuant = 0;
                if (objComplexo.length > 0)
                    campoQuant = scope.$parent[primeiro][string.split(".")[0]][objComplexo].length;
                else if (typeof scope.$parent[primeiro][string] == "string")
                    campoQuant = scope.$parent[primeiro][string].length;
                $timeout(function () {
                    let velhoString = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo] : scope.$parent[primeiro][string];
                    if (newString === velhoString && campoQuant >= 0 && scope.naoExecute !== 0) {
                        if (newString instanceof Date)
                            if (scope.$parent[primeiro][string])
                                scope.$parent[primeiro][string] = moment(newString).format("DD/MM/YYYY");
                        let escopo = angular.element(document.getElementById("AppController")).scope();
                        escopo.novaDados.setEndStartCount(campoDados, 1, 10);
                        escopo.items = [];
                        escopo.telas.principal[escopo.emQualTela] = [];
                        delete escopo.novaDados[campoDados];
                        escopo.scroll_start_count[escopo.emQualTela] = 1;
                        escopo.scroll_end_count[escopo.emQualTela] = 10;
                        escopo.qualDados = campoDados;
                        escopo.txtAcao = txtAcao;
                        escopo.txtStartCount = 1;
                        escopo.txtEndCount = 10;
                        escopo.start_count = 1;
                        escopo.end_count = 10;
                        escopo[configExe]()["start_count"] = 1;
                        escopo[configExe]()["end_count"] = 10;
                        if (typeof velhoString == "string") {
                            escopo.str_string = velhoString.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                            scope.$parent[primeiro][string] = velhoString.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`")
                        } else {
                            escopo.str_string = velhoString;
                            scope.$parent[primeiro][string] = velhoString
                        }
                        console.log("@@@ alterou???");
                        escopo.infinite_scroll_kill = false;
                        escopo.killValue = false;
                        fixData(time);
                        counter = 1;
                        podePesquisar = velhoString;
                        $timeout(() => {
                            scope.$apply()
                        }
                        );
                        return escopo.executeNew(configExe)
                    }
                }, time)
            }
            var posicao = attr.posicao;
            var tempo = attr.tempo;
            var key;
            function ifChanges() {
                if (attr.tempo < 1500)
                    var tempo = 1500;
                else
                    var tempo = attr.tempo;
                console.log("@@@ o que ta pegando ", objComplexo, " segundo: ", primeiro, string);
                let campoQuant = 0;
                if (!!objComplexo && objComplexo.length > 0)
                    campoQuant = scope.$parent[primeiro][string.split(".")[0]][objComplexo].length;
                else if (typeof scope.$parent[primeiro][string] == "string")
                    campoQuant = scope.$parent[primeiro][string].length;
                if (campoQuant <= Number(posicao)) {
                    if (campoQuant === 0) {
                        delete scope.$parent.novaDados[campoDados];
                        scope.$apply()
                    }
                    clearTimeout(myInterval);
                    var myInterval = execSearch(tempo)
                } else if (campoQuant === Number(posicao) + 1) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo * 2 / 3);
                    var myInterval = execSearch(tempo)
                } else if (campoQuant === Number(posicao) + 2) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo / 3);
                    var myInterval = execSearch(tempo)
                } else {
                    clearTimeout(myInterval);
                    var myInterval = execSearch(500)
                }
            }
            angular.element("#" + attr.id).on("input", function () {
                scope.naoExecute = 1;
                ifChanges()
            });
            var newString;
            var podePesquisar;
            var counter;
            angular.element("#" + attr.id).on("keypress", function (event) {
                $timeout(function () {
                    let velhoString = objComplexo.length > 0 ? scope.$parent[primeiro][string.split(".")[0]][objComplexo] : scope.$parent[primeiro][string];
                    let escopo = angular.element(document.getElementById("AppController")).scope();
                    if (podePesquisar !== velhoString && event.keyCode === 13) {
                        scope.naoExecute = 0;
                        $rootScope.qualDados = campoDados;
                        scope.$parent.novaDados.setEndStartCount(campoDados, 1, 10);
                        $rootScope.txtAcao = txtAcao;
                        if (typeof velhoString == "string")
                            $rootScope.str_string = velhoString.replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                        else
                            $rootScope.str_string = velhoString;
                        $rootScope.infinite_scroll_kill = false;
                        $rootScope.killValue = false;
                        fixData();
                        podePesquisar = velhoString;
                        counter = 1;
                        scope.$apply();
                        return escopo.executeNew(configExe)
                    } else
                        counter++
                }, 250)
            })
        }
    }
});
app.directive("inputSearchConsulta", function () {
    return {
        restrict: "A",
        replace: true,
        scope: {
            posicao: "=",
            tempo: "=",
            txtAcao: "=",
            dados: "=",
            comando: "=",
            campo: "="
        },
        link: function (scope, el, attr, ctrl) {
            var txtAcao = scope.txtAcao;
            var nome = attr.ngModel;
            var primeiro = nome.substr(0, nome.indexOf("."));
            var string = nome.substr(nome.indexOf(".") + 1);
            var campoDados = attr.dados;
            var comandoFunc = attr.comando;
            var campoFunc = attr.campo;
            if (scope.$parent[primeiro][string] === undefined) {
                scope.$parent[primeiro][string] = "";
                campoInput = scope.$parent[primeiro][string]
            }
            function fixData(t) {
                if (scope.$parent.formData.txtBrowse !== undefined) {
                    scope.$parent.paramHeaders.txtBrowse = scope.$parent.formData.txtBrowse;
                    delete scope.$parent.formData.txtBrowse;
                    t = Number(t) + 200;
                    setTimeout(function () {
                        scope.$parent.formData.txtBrowse = scope.$parent.paramHeaders.txtBrowse;
                        scope.$apply()
                    }, t)
                }
            }
            function execSearch(time) {
                var newString = scope.$parent[primeiro][string];
                if (scope.$parent.componenteAtual.pesquisaEfetuada == 1)
                    if (typeof campoFunc !== "undefined")
                        scope.$parent.componenteAtual[comandoFunc](campoFunc);
                    else
                        scope.$parent.componenteAtual[comandoFunc]();
                setTimeout(function () {
                    if (newString === scope.$parent[primeiro][string] && scope.$parent[primeiro][string].length !== 0 && scope.naoExecute !== 0) {
                        scope.$parent.formData.txtAcao = txtAcao;
                        if (typeof scope.$parent[primeiro][string] == "string")
                            scope.$parent.formData.str_string = scope.$parent[primeiro][string].replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                        else if (typeof scope.$parent[primeiro][string] == "undefined")
                            scope.$parent.formData.str_string = "";
                        fixData(time);
                        counter = 1;
                        podePesquisar = scope.$parent[primeiro][string];
                        return scope.$parent.formAjax()
                    }
                }, time)
            }
            var posicao = attr.posicao;
            var tempo = attr.tempo;
            var key;
            function ifChanges() {
                if (attr.tempo < 1500)
                    var tempo = 1500;
                else
                    var tempo = attr.tempo;
                if (scope.$parent[primeiro][string].length <= Number(posicao)) {
                    if (scope.$parent[primeiro][string].length === 0) {
                        delete scope.$parent.dados[campoDados];
                        scope.$apply()
                    }
                    clearTimeout(myInterval);
                    var myInterval = execSearch(tempo)
                } else if (scope.$parent[primeiro][string].length === Number(posicao) + 1) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo * 2 / 3);
                    var myInterval = execSearch(tempo)
                } else if (scope.$parent[primeiro][string].length === Number(posicao) + 2) {
                    clearTimeout(myInterval);
                    tempo = Math.floor(tempo / 3);
                    var myInterval = execSearch(tempo)
                } else {
                    clearTimeout(myInterval);
                    var myInterval = execSearch(500)
                }
            }
            angular.element("#" + attr.id).on("input", function () {
                scope.naoExecute = 1;
                ifChanges()
            });
            var newString;
            var podePesquisar;
            var counter;
            angular.element("#" + attr.id).on("keypress", function (event) {
                if (podePesquisar !== scope.$parent[primeiro][string] && event.keyCode === 13) {
                    scope.naoExecute = 0;
                    scope.$parent.formData.txtAcao = txtAcao;
                    if (typeof scope.$parent[primeiro][string] == "string")
                        scope.$parent.formData.str_string = scope.$parent[primeiro][string].replace(/"/g, "&quot").replace(/</g, "&lt").replace(/>/g, "&gt").replace(/'/g, "`");
                    else if (typeof scope.$parent[primeiro][string] == "undefined")
                        scope.$parent.formData.str_string = "";
                    fixData();
                    podePesquisar = scope.$parent[primeiro][string];
                    counter = 1;
                    return scope.$parent.formAjax()
                } else
                    counter++
            })
        }
    }
});
app.directive("uploadPreCheck", function () {
    return {
        restrict: "A",
        replace: true,
        scope: {
            form: "="
        },
        link: function (scope, element, attrs, ctrl) {
            var form = scope.$parent[attrs.form];
            var maxError = [];
            angular.element("#file_master").on("click", function () {
                if ((form.file.$error.maxSize || !form.file.$error.maxSize) && form.file.$error.required) {
                    form.$invalid = true;
                    scope.$apply()
                } else {
                    form.$invalid = false;
                    scope.$apply()
                }
            });
            angular.element("#tipo_cor").on("change", function () {
                if ((form.file.$error.maxSize || !form.file.$error.maxSize) && form.file.$error.required) {
                    form.$invalid = true;
                    scope.$apply()
                } else {
                    form.$invalid = false;
                    scope.$apply()
                }
            })
        }
    }
});
app.directive("verificaAlteracao", function () {
    return {
        restrict: "A",
        replace: true,
        scope: {
            form: "=",
            ancora: "="
        },
        link: function (scope, element, attrs, ctrl) {
            var arrayForm = [];
            var form = scope.$parent[attrs.form];
            form.$alterado = false;
            angular.element("#" + attrs.ancora).on("show.bs.modal", function () {
                if (scope.$parent.paramHeaders.txtLocalizacao == undefined) {
                    scope.$parent.paramHeaders.txtLocalizacao = "";
                    scope.$apply()
                }
                if (scope.$parent.paramHeaders.txtLocalizacao.length == 0)
                    setTimeout(function () {
                        scope.$parent.paramHeaders.txtLocalizacao = null;
                        scope.$apply()
                    }, 100);
                form.$alterado = false;
                scope.$apply()
            });
            angular.element("#" + attrs.ancora).on("shown.bs.modal", function () {
                for (var i = 0; i < form.$$controls.length; i++)
                    arrayForm.push(form.$$controls[i].$viewValue);
                form.$alterado = false;
                scope.$apply()
            });
            function checkCampos() {
                var count = 0;
                for (var i = 0; i < form.$$controls.length; i++)
                    if (arrayForm[i] !== form.$$controls[i].$viewValue)
                        count = count + 1;
                if (count > 0) {
                    form.$alterado = true;
                    scope.$apply()
                } else {
                    form.$alterado = false;
                    scope.$apply()
                }
            }
            angular.element("#" + attrs.form).on("input", function () {
                checkCampos()
            });
            angular.element("#" + attrs.form).change(function () {
                checkCampos()
            });
            angular.element("#" + attrs.ancora).on("hidden.bs.modal", function () {
                arrayForm.splice(0, arrayForm.length)
            })
        }
    }
});
app.directive("rotateFlip", function () {
    var first = true;
    return {
        restrict: "AEC",
        scope: {
            flag: "=rotateFlip"
        },
        link: function (scope, element) {
            scope.$watch("flag", function () {
                _toggle(scope, element, !first);
                first = false
            });
            function _toggle(scope, element) {
                element.toggleClass("rotated", scope.flag)
            }
        }
    }
});
app.directive("upperCase", function () {
    return {
        require: "ngModel",
        link: function (scope, element, attrs, testeUpper) {
            var upperCase = function (inputText) {
                if (inputText === undefined)
                    return inputText = "";
                var upperCaseValue = inputText.toUpperCase();
                if (inputText === undefined)
                    inputText = "";
                else if (upperCaseValue !== inputText) {
                    testeUpper.$setViewValue(upperCaseValue);
                    testeUpper.$render()
                }
                return upperCaseValue
            };
            testeUpper.$parsers.push(upperCase);
            upperCase(scope[attrs.ngModel])
        }
    }
});
app.directive("numericOnly", function () {
    return {
        require: "ngModel",
        link: function (scope, element, attrs, modelCtrl) {
            modelCtrl.$parsers.push(function (inputValue) {
                var transformedIput = inputValue ? inputValue.replace(/[^\d.-]/g, "") : null;
                if (transformedIput != inputValue) {
                    modelCtrl.$setViewValue(transformedIput);
                    modelCtrl.$render()
                }
                return transformedIput
            })
        }
    }
});
app.directive("ngMax", function () {
    return function (scope, element, attrs) {
        angular.element(element).on("keypress", function (e) { })
    }
});
app.directive("moveNextOnMaxlength", function () {
    return {}
});
app.directive("brcDataValida", function () {
    return {
        require: "ngModel",
        restrict: "A",
        link: function (scope, element, attributes, modelVal) {
            modelVal.$validators.brcValidDate = function (value) {
                if (value === undefined || value === null || value === "")
                    return true;
                return moment(value, ["DD/MM/YYYY"], true).isValid()
            }
        }
    }
});
app.directive("brcDataMax", function () {
    return {
        require: "ngModel",
        restrict: "A",
        link: function (scope, element, attributes, modelVal) {
            modelVal.$validators.brcMaxDate = function (value) {
                if (value === undefined || value === null || value === "")
                    return true;
                return moment(value, ["DD/MM/YYYY"], true).isBefore(moment(attributes.brcDataMax, ["DD/MM/YYYY"], true)) || moment(value, ["DD/MM/YYYY"], true).isSame(moment(attributes.brcDataMax, ["DD/MM/YYYY"], true))
            }
        }
    }
});
app.directive("brcDataMin", function () {
    return {
        require: "ngModel",
        restrict: "A",
        link: function (scope, element, attributes, modelVal) {
            modelVal.$validators.brcMinDate = function (value) {
                if (value === undefined || value === null || value === "")
                    return true;
                return moment(value, ["DD/MM/YYYY"], true).isAfter(moment(attributes.brcDataMin, ["DD/MM/YYYY"], true)) || moment(value, ["DD/MM/YYYY"], true).isSame(moment(attributes.brcDataMin, ["DD/MM/YYYY"], true))
            }
        }
    }
});
app.directive("compareTo", function () {
    return {
        require: "ngModel",
        scope: {
            confirmPassword: "=compareTo"
        },
        link: function (scope, element, attributes, modelVal) {
            modelVal.$validators.compareTo = function (val) {
                return val == scope.confirmPassword
            }
                ;
            scope.$watch("confirmPassword", function () {
                modelVal.$validate()
            })
        }
    }
});
var Req = true;
app.directive("pwMeter", function () {
    return {
        require: "ngModel",
        restrict: "E",
        scope: {
            password: "=ngModel"
        },
        link: function (scope, element, attributes, ctrl) {
            scope.$watch("password", function (newVal) {
                if (newVal == undefined || newVal != undefined && newVal.length < 6)
                    scope.strength = 0;
                else
                    scope.strength = isSatisfied(newVal && newVal.length >= 6) + isSatisfied(newVal && /[A-z]/.test(newVal)) + isSatisfied(newVal && /(?=.*\W)/.test(newVal)) + isSatisfied(newVal && /\d/.test(newVal));
                function isSatisfied(criteria) {
                    return criteria ? 1 : 0
                }
                ctrl.$validators.pwMeter = function (strength) {
                    if (Req == true)
                        if (scope.strength <= 2)
                            return false;
                        else {
                            if (scope.strength > 2)
                                return true
                        }
                    else
                        return true
                }
                    ;
                ctrl.$validate()
            })
        },
        template: '<div class="pl-10 bg-danger" ng-show="strength === 0">Senha inválida, mín. 6 caracteres, máx. 30.</div>' + '<div class="pl-10 bg-danger" ng-show="(strength <= 2 && strength > 0)">Senha fraca (Maiús./Minús.,Número e Sí­mbolo).</div>' + '<div class="pl-10 bg-yellow" ng-show="strength === 3">Senha válida, média (Maiús./Minús.,Número e Sí­mbolo).</div>' + '<div class="pl-10 bg-success" ng-show="strength === 4">Senha válida, forte.</div>'
    }
});
app.directive("patternValidator", function () {
    return {
        require: "ngModel",
        restrict: "A",
        link: function (scope, element, attributes, ctrl) {
            ctrl.$parsers.unshift(function (viewValue) {
                var patt = new RegExp(attributes.patternValidator);
                var isValid = patt.test(viewValue);
                ctrl.$setValidity("passwordPattern", isValid);
                return viewValue
            })
        }
    }
});
app.directive("ngFileSelect", function (fileReader, $timeout) {
    return {
        scope: {
            ngModel: "="
        },
        link: function ($scope, el) {
            function getFile(file) {
                fileReader.readAsDataURL(file, $scope).then(function (result) {
                    $timeout(function () {
                        $scope.ngModel = result
                    })
                })
            }
            el.bind("change", function (e) {
                var file = (e.srcElement || e.target).files[0];
                getFile(file)
            })
        }
    }
});
app.directive("validaCampoEmail", function () {
    return {
        restrict: "A",
        link: function (scope, element, attrs) {
            scope.$watch(attrs.ngModel, function (v) {
                regex_email = /^(([^<>()\[\]\\.,;:\s@""]+(\.[^<>()\[\]\\.,;:\s@""]+)*)|(""+""))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Zàáâãêéíôõü�?�?�?�?�?�?�?�?�?�?ç�?\-0-9]+\.)+[a-zA-Z]{2,}))$/;
                if (regex_email.test(v))
                    return scope.paramHeaders.valida_campo_email = true,
                        scope.paramHeaders.texto_email = v;
                else
                    return scope.paramHeaders.valida_campo_email = false,
                        scope.paramHeaders.texto_email = v
            })
        }
    }
});
app.directive("validaCampoNomeSobrenome", function () {
    return {
        require: "ngModel",
        restrict: "A",
        link: function (scope, element, attrs, ctrl) {
            scope.$watch(attrs.ngModel, function (model_nome_completo) {
                scope.paramHeaders.texto_nome_sobrenome = model_nome_completo;
                if (model_nome_completo != undefined && model_nome_completo.length > 0) {
                    model_nome_completo = model_nome_completo.replace(/\s+/g, " ");
                    var words = model_nome_completo.toLowerCase().split(" ");
                    for (let a = 0; a < words.length; a++) {
                        const w = words[a];
                        words[a] = w[0].toUpperCase() + w.slice(1)
                    }
                    regex_nome_sobrenome = /^[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+\s([A-z\u00C0-\u017F'´]\s?)*[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+$/;
                    if (regex_nome_sobrenome.test(words.join(" ")))
                        return scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1]] = words.join(" "),
                            ctrl.$invalid = false;
                    else
                        return scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1]] = words.join(" "),
                            ctrl.$invalid = true
                }
            })
        }
    }
});
app.directive("validaCampoNomeSobrenomeMulti", function () {
    return {
        restrict: "A",
        replace: true,
        scope: {
            index: "@",
            form: "="
        },
        link: function (scope, element, attrs) {
            $("#ui_view").ready(function () {
                var form = scope.$parent[attrs.form];
                if (form.$nomesValida == undefined)
                    form.$nomesValida = false;
                angular.element("#" + attrs.id).on("input", function () {
                    if (scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1].split("[")[0]] !== undefined && scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1].split("[")[0]][attrs.index] !== undefined) {
                        scope.$parent.formData.id_visitante_existe[attrs.index] = "";
                        var nome_mudanca = form[attrs.id].$modelValue;
                        var model_nome_completo = nome_mudanca.replace(/\s+/g, " ");
                        scope.valida_campo_nome_sobrenome_multi = false;
                        var words = model_nome_completo.toLowerCase().split(" ");
                        for (let a = 0; a < words.length; a++) {
                            const w = words[a];
                            words[a] = w[0].toUpperCase() + w.slice(1)
                        }
                        regex_nome_sobrenome = /^[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+\s([A-z\u00C0-\u017F'´]\s?)*[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+$/;
                        var input_text_nome = words.join(" ");
                        if (regex_nome_sobrenome.test(words.join(" "))) {
                            scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1].split("[")[0]][attrs.index] = words.join(" ");
                            form[attrs.id].valida_campo_nome_sobrenome = true;
                            validacaoCampos(form);
                            scope.$apply()
                        } else {
                            scope.$parent[attrs.ngModel.split(".")[0]][attrs.ngModel.split(".")[1].split("[")[0]][attrs.index] = words.join(" ");
                            if (scope.$parent.paramHeaders.pesquisa_convidado != undefined)
                                delete scope.$parent.paramHeaders.pesquisa_convidado[attrs.index];
                            form[attrs.id].valida_campo_nome_sobrenome = false;
                            validacaoCampos(form);
                            scope.$apply()
                        }
                        function validacaoCampos() {
                            let count = 0;
                            Object.keys(form).forEach(function (key) {
                                if (key.substr(0, 7) == attrs.ngModel.split(".")[1].split("[")[0])
                                    if (form[key].valida_campo_nome_sobrenome == false)
                                        count = count + 1
                            });
                            if (count > 0)
                                form.$nomesValida = false;
                            else
                                form.$nomesValida = true
                        }
                    }
                })
            })
        }
    }
});
app.directive("validaCampoNomeCompleto", function () {
    return {
        restrict: "A",
        require: "ngModel",
        link: function (scope, elemento, attrs, ngModel) {
            ngModel.$parsers.push(formataNome);
            ngModel.$formatters.push(formataNome);
            scope.$watch(function () {
                return ngModel.$modelValue
            }, function (novo) {
                liberaCampoForm(novo)
            });
            function liberaCampoForm(campoForm) {
                if (campoForm == undefined)
                    return campoForm = "";
                let nomeFormatado = campoForm;
                if (typeof nomeFormatado == "string" && validaNome(nomeFormatado) || nomeFormatado.length == 0)
                    ngModel.$setValidity("nomeCompleto", true);
                else
                    ngModel.$setValidity("nomeCompleto", false);
                renderizaCampo(nomeFormatado)
            }
            function renderizaCampo(campoFormFormatado) {
                ngModel.$viewModel = campoFormFormatado;
                ngModel.$setViewValue(campoFormFormatado);
                ngModel.$render();
                return campoFormFormatado
            }
            function validaNome(inputNome) {
                let nomeRegex = new RegExp(/^[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+\s([A-z\u00C0-\u017F'´]\s?)*[A-Z\u00C0-\u017F'´][A-z\u00C0-\u017F'´]+$/);
                let nomeValido = nomeRegex.test(inputNome);
                return nomeValido
            }
            function formataNome(inputText) {
                var nomeCompletoFinal = "";
                if (!inputText)
                    return "";
                nomeTransitorio1 = inputText.replace(/^\s+|\s+$/g, "");
                nomeTransitorio2 = nomeTransitorio1.replace(/\s+/g, " ");
                var nomeArray = nomeTransitorio2.toLowerCase().split(" ");
                nomesFinais = [];
                for (let word in nomeArray) {
                    let nome = nomeArray[word];
                    let primeiro = 1;
                    if (nome.match(/^(de|do|da|e|a|o)$/))
                        primeiro = 0;
                    let letraInicial = nome.substring(0, primeiro).toUpperCase();
                    let restoNome = nome.substring(primeiro, nome.length).toLowerCase();
                    nomesFinais.push(letraInicial + restoNome)
                }
                return nomesFinais.join(" ")
            }
        }
    }
});
app.directive("lvlDraggable", ["$rootScope", "uuid", function ($rootScope, uuid) {
    return {
        restrict: "A",
        link: function (scope, el, attrs, controller) {
            angular.element(el).attr("draggable", "true");
            var id = angular.element(el).attr("id");
            if (!id) {
                id = uuid.new();
                angular.element(el).attr("id", id)
            }
            el.bind("dragstart", function (e) {
                e.originalEvent.dataTransfer.setData("text", id);
                $rootScope.$emit("LVL-DRAG-START")
            });
            el.bind("dragend", function (e) {
                $rootScope.$emit("LVL-DRAG-END")
            })
        }
    }
}
]);
app.directive("onloadIndex", function () {
    return {
        link: function (scope, elem, attrs) {
            elem.on("load", function (e) {
                setTimeout(function () {
                    scope.$parent.hideLoader = true
                }, 100)
            })
        }
    }
});
app.factory("errorInterceptor", ["$q", "$document", function ($q, $document) {
    return {
        "responseError": function (rejection) {
            if (rejection.status == 403 && rejection.headers("cf-mitigated")) {
                let jaTem = $document[0].getElementById("idChallengeCloudflare");
                if (jaTem)
                    jaTem.remove();
                let _div = document.createElement("div");
                _div.id = `idChallengeCloudflare`;
                let _buttonClose = document.createElement("button");
                _buttonClose.classList.add("brcapp-challenge-cloudflare__close");
                _buttonClose.style.zIndex = "100";
                _buttonClose.style.position = "absolute";
                _buttonClose.style.top = "0.5rem";
                _buttonClose.style.right = "0";
                _buttonClose.style.background = "transparent";
                _buttonClose.style.color = "red";
                _buttonClose.style.border = "none";
                _buttonClose.style.fontSize = "18px";
                let _iconClose = document.createElement("i");
                _iconClose.classList.add("fas");
                _iconClose.classList.add("fa-times");
                _buttonClose.appendChild(_iconClose);
                let _iframe = document.createElement("iframe");
                _iframe.src = `https://www.brcondominio.com.br/br1/app/verifica.html`;
                _iframe.style.width = "100%";
                _iframe.style.height = "100%";
                _iframe.style.position = "absolute";
                _iframe.style.backgroundColor = "#f3f5f7";
                _iframe.style.top = "0";
                if (AppMobile)
                    _iframe.style.top = "var(--notch-inset-top)";
                _iframe.style.left = "0";
                _iframe.classList.add("main-content");
                _iframe.classList.add("infinite-scroll-container");
                _div.appendChild(_buttonClose);
                _div.appendChild(_iframe);
                let html = $document[0].getElementsByTagName("html")[0];
                html.style.background = "transparent";
                let body = $document[0].getElementsByTagName("body")[0];
                body.style.background = "transparent";
                let main = $document[0].querySelector("main");
                if (main)
                    main.style.display = "none";
                let headers = $document[0].querySelectorAll("header");
                if (headers)
                    for (header of headers)
                        header.style.display = "none";
                let headerMobile = $document[0].querySelector("header.topbar.topbar-mobile");
                if (headerMobile)
                    headerMobile.style.display = "none";
                let sidebar = $document[0].querySelector("aside.sidebar");
                if (sidebar)
                    sidebar.style.display = "none";
                let uiViewDiv = $document[0].querySelector("main");
                if (uiViewDiv && uiViewDiv.nextSibling)
                    uiViewDiv.parentNode.insertBefore(_div, uiViewDiv.nextSibling);
                else if (uiViewDiv)
                    uiViewDiv.parentNode.appendChild(div);
                let searchInterval;
                let searchTimeout;
                const cleaning = function () {
                    html.style.background = "";
                    body.style.background = "";
                    if (headers)
                        for (header of headers)
                            header.style.display = "";
                    if (headerMobile)
                        headerMobile.style.display = "";
                    if (sidebar)
                        sidebar.style.display = "";
                    main.style.display = "";
                    clearInterval(searchInterval);
                    clearTimeout(searchTimeout);
                    $document[0].querySelector("button.brcapp-challenge-cloudflare__close").removeEventListener("click", function () { });
                    $document[0].getElementById("idChallengeCloudflare").remove()
                };
                const searchInside = function (_searchInterval) {
                    const iframe = $document[0].querySelector("#idChallengeCloudflare iframe");
                    const _iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    let elementInside = _iframeDoc.getElementsByTagName("resolvido");
                    if (elementInside && elementInside[0]) {
                        if (scop) {
                            scop.mensagemDeErroEmModal("Finalizado o processo de ReCaptcha. Continue de onde parou.", "success");
                            clearInterval(searchInterval)
                        }
                        cleaning()
                    } else
                        console.info("Searching...")
                };
                const iframe = $document[0].querySelector("#idChallengeCloudflare iframe");
                let iframeDoc;
                if (iframe) {
                    iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    if (iframeDoc) {
                        searchInterval = setInterval(searchInside, 10 * 1E3);
                        searchTimeout = setTimeout(function () {
                            clearInterval(searchInterval);
                            cleaning();
                            if (scop)
                                scop.mensagemDeErroEmModal("O processo de ReCaptcha falhou...")
                        }, 10 * 60 * 1E3)
                    }
                }
                $document[0].querySelector("button.brcapp-challenge-cloudflare__close").addEventListener("click", function () {
                    if (scop)
                        scop.mensagemDeSimNaoModal(`Cancelar o processo pode atrapalhar o uso do App. Gostaria de cancelar mesmo assim?`, "warning", cleaning)
                });
                return
            }
            return $q.reject(rejection)
        }
    }
}
]);
app.factory("$utilsService", function () {
    var utilsService = {};
    utilsService.observeDomChange = function (domElement, doThisOnChange, observationOptions) {
        var defaultOptions = {
            childList: true,
            subtree: true
        };
        var options = observationOptions || defaultOptions;
        var MutationObserver = window.MutationObserver || window.WebkitMutationObserver || window.MozMutationObserver;
        var observer = new MutationObserver(function anElementIWatchChanged(mutations) {
            doThisOnChange()
        }
        );
        observer.observe(domElement, options)
    }
        ;
    return utilsService
});
app.factory("fileReader", function ($q, $log) {
    var onLoad = function (reader, deferred, scope) {
        return function () {
            scope.$apply(function () {
                deferred.resolve(reader.result)
            })
        }
    };
    var onError = function (reader, deferred, scope) {
        return function () {
            scope.$apply(function () {
                deferred.reject(reader.result)
            })
        }
    };
    var onProgress = function (reader, scope) {
        return function (event) {
            scope.$broadcast("fileProgress", {
                total: event.total,
                loaded: event.loaded
            })
        }
    };
    var getReader = function (deferred, scope) {
        var reader = new FileReader;
        reader.onload = onLoad(reader, deferred, scope);
        reader.onerror = onError(reader, deferred, scope);
        reader.onprogress = onProgress(reader, scope);
        return reader
    };
    var readAsDataURL = function (file, scope) {
        var deferred = $q.defer();
        var reader = getReader(deferred, scope);
        reader.readAsDataURL(file);
        return deferred.promise
    };
    return {
        readAsDataURL: readAsDataURL
    }
});
app.factory("notify", ["$http", function (win) {
    var msgs = [];
    return function (msg) { }
}
]);
app.decorator("$xhrFactory", ["$delegate", "$injector", function ($delegate, $injector) {
    return function (method, url) {
        let xhr = $delegate(method, url);
        let $http = $injector.get("$http");
        let callConfig = $http.pendingRequests[$http.pendingRequests.length - 1];
        if (angular.isFunction(callConfig.onProgress))
            xhr.addEventListener("progress", callConfig.onProgress);
        return xhr
    }
}
]);
app.directive("loading", ["$http", function ($http) {
    return {
        restrict: "A",
        link: function (scope, elm, attrs) {
            scope.isLoading = function () {
                return $http.pendingRequests.length > 0
            }
                ;
            scope.notProcessResquests = function () {
                return $http.pendingRequests.length
            }
                ;
            scop.$watch(scope.isLoading, function (v) {
                if (v)
                    console.log(v, "resultado");
                else
                    console.log(v, "resultado")
            })
        }
    }
}
]);
app.component("trileano", {
    template: `\n    <div class="trileano-container" ng-click="eventoClick($event)">\n        <span class="trileano-text">{{ qualLabel }}</span>\n        <div class="trileano-content" \n             ng-class="{ 'trileano-vermelho': checked1, 'trileano-verde': checked3 }">\n            <input \n                ng-click="$event.preventDefault()"\n                ng-class="{'trileano-checked': checked1}"\n                class="trileano-input trileano-vermelho" \n                id="trileano_1_{{id}}">\n            <label\n                class="trileano-label" \n                for="trileano_1_{{id}}"></label>\n            <input\n                ng-click="$event.preventDefault()"\n                ng-class="{'trileano-checked': checked2}"\n                class="trileano-input"\n                id="trileano_2_{{id}}">\n            <label \n                class="trileano-label"\n                for="trileano_2_{{id}}"></label>\n            <input \n                ng-click="$event.preventDefault()"\n                ng-class="{'trileano-checked': checked3}"\n                class="trileano-input trileano-verde"\n                id="trileano_3_{{id}}">\n            <label\n                class="trileano-label"\n                for="trileano_3_{{id}}"></label>\n        </div>\n    </div>`,
    bindings: {
        ngModel: "=",
        label: "<",
        onUpdate: "&",
        base: "@"
    },
    controller: ["$scope", (scope) => {
        scope.checked1 = true;
        scope.checked2 = false;
        scope.checked3 = false;
        scope.qualLabel = "Não Respondido";
        scope.id = Math.abs(crypto.getRandomValues(new Int32Array(1))[0]);
        scope.$ctrl.ngModel = 0;
        scope.eventoClick = (evento) => {
            evento.preventDefault();
            try {
                if (scope.checked3 === true) {
                    scope.checked3 = false;
                    scope.checked2 = false;
                    scope.checked1 = true;
                    scope.qualLabel = scope.$ctrl.label.esquerda;
                    scope.$ctrl.ngModel = 0;
                    scop.componenteAtual[scope.$ctrl.base] = 0;
                    console.log("@@@ olha o checked3 ", scope.$ctrl, scop.componenteAtual[scope.$ctrl.base]);
                    scope.$ctrl.onUpdate();
                    return
                } else if (scope.checked1 === true) {
                    scope.checked3 = false;
                    scope.checked2 = true;
                    scope.checked1 = false;
                    scope.qualLabel = scope.$ctrl.label.meio;
                    scope.$ctrl.ngModel = null;
                    scop.componenteAtual[scope.$ctrl.base] = null;
                    console.log("@@@ olha o middle ", scope.$ctrl, scop.componenteAtual[scope.$ctrl.base]);
                    scope.$ctrl.onUpdate();
                    return
                } else if (scope.checked2 === true) {
                    scope.checked3 = true;
                    scope.checked2 = false;
                    scope.checked1 = false;
                    scope.qualLabel = scope.$ctrl.label.direita;
                    scope.$ctrl.ngModel = 1;
                    scop.componenteAtual[scope.$ctrl.base] = 1;
                    console.log("@@@ olha o checked2 ", scope.$ctrl, scop.componenteAtual[scope.$ctrl.base]);
                    scope.$ctrl.onUpdate();
                    return
                }
            } catch (error) {
                console.error(error)
            }
        }
    }
    ]
});
app.service("$esperaApply", function () {
    return {
        safeApply: function ($scope, fn) {
            let phase = $scope.$root.$$phase;
            if (phase == "$apply" || phase == "$digest")
                if (fn && typeof fn === "function")
                    fn();
                else
                    $scope.$apply(fn)
        }
    }
});
app.factory("$redirecionaCentralMensagens", ["$state", "$http", "$window", "$timeout", "$transitions", function ($state, $http, $window, $timeout, $transitions) {
    let scope = angular.element(document.getElementById("AppController")).scope();
    const chamadaTrocaUnidade = function (unidade) {
        scop.hideLoaderMain = true;
        scop.hideLoader = false;
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + dbTrocaUnidade,
            method: "POST",
            data: {
                trocaAutoUnd: unidade
            },
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            scop.dados = response.data;
            if (scope.dados.CONTROLE.STATUS === 0 && scope.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            if (scop.dados.CONTROLE.STATUS === 1 && scop.dados.CONTROLE.REDIRECIONA === 0) {
                scop.hideLoader = true;
                scop.componente_modalCorrespondencia.btn_redirecionar = true;
                $("html,body").css("overflow", "hidden")
            }
            if (scop.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                scop.dados.CONTROLE.STATUS = 1;
                scop.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                scop.promptReload = false;
                scop.alertShowAll = false;
                scop.modalAlertShow = true;
                scop.hideLoaderMain = true
            }
        }).catch(function (response) {
            scop.hideLoaderMain = true;
            scop.errRetInt(response)
        }),
            function (response) {
                scop.hideLoaderMain = true;
                scop.errRetInt(response)
            }
            ;
        scop.remove_style_persistente_sidebar();
        scop.pulse = true
    };
    const trocaDeUnidade = function (crypto, itemsPush) {
        scope.componente_modalCorrespondencia.btn_redirecionar = false;
        scope.componente_modalCorrespondencia.correspondenciaModal(false);
        scope.matadoresDeScroll[itemsPush.area] = false;
        $timeout(() => {
            scope.dados_push = {};
            scope.$apply()
        }
        );
        $http({
            url: RemoteURL + "inicio.cfm?instance=" + crypto,
            method: "POST",
            data: {
                area_push: itemsPush.area,
                area_id_push: itemsPush.area_id,
                area_local_push: itemsPush.area_local,
                message_id_push: itemsPush.message_id
            },
            crossDomain: true,
            xhrFields: {
                withCredentials: true
            }
        }).then(function (response) {
            scope.dados = response.data;
            let obj = {};
            obj.area = response.data.AREA_PUSH;
            obj.area_id = response.data.AREA_ID_PUSH;
            obj.area_local = response.data.AREA_LOCAL_PUSH;
            obj.message_id = response.data.MESSAGE_ID_PUSH;
            scope.matadoresDeScroll[itemsPush.area] = true;
            $timeout(() => {
                scope.$apply()
            }
                , 1500);
            if (scope.dados.CONTROLE.STATUS === 0 && scope.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = scope.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            if (scope.dados.CONTROLE.STATUS === 1 && scope.dados.CONTROLE.REDIRECIONA === 1) {
                scope.entrada_componente_arq_diretorio = false;
                scope.importacao_arq_diretorio = false;
                scope.arq_foi_compartilhado = false;
                scope.alertShow = false;
                scope.alertShowAll = false;
                scope.getCrypto(0, false, obj)
            }
            if (scope.dados.CONTROLE.RESPOSTA.substring(0, 26) == "OCORREU UM ERRO INESPERADO") {
                scope.dados.CONTROLE.STATUS = 1;
                scope.dados.CONTROLE.RESPOSTA = "Ops! isto é constrangedor mas ocorreu um erro. Já estamos trabalhando para solucionar sua correção. Retorne mais tarde ou entre em contato direto com a administração!";
                scope.promptReload = false;
                scope.alertShowAll = false;
                scope.modalAlertShow = true;
                scope.hideLoaderMain = true
            }
        }).catch(function (response) {
            scope.matadoresDeScroll[itemsPush.area] = true;
            $timeout(() => {
                scope.$apply()
            }
                , 1E3);
            scope.hideLoaderMain = true;
            scope.errRetInt(response)
        }),
            function (response) {
                scope.matadoresDeScroll[itemsPush.area] = true;
                $timeout(() => {
                    scope.$apply()
                }
                    , 1E3);
                scope.hideLoaderMain = true
            }
            ;
        scope.remove_style_persistente_sidebar();
        scope.pulse = true
    };
    const processoPrincipal = function (objeto, config) {
        scope.hideLoaderMain = true;
        const indexSidebar = scop.elemSidebar.findIndex((e) => scope.retornoElemSidebar(objeto.area).TAA_ID == e.TAA_ID);
        scope.add_style_persistente_sidebar(indexSidebar, scope.retornoElemSidebar(objeto.area).MENU_POSICAO);
        if (objeto.area_local == scope.localidade) {
            if (scope.retornoObjModalPush(objeto.area).staff_ou_condomino == scope.staff_ou_condomino) {
                scope.componente_modalCorrespondencia.btn_redirecionar = false;
                scope.componente_modalCorrespondencia.correspondenciaModal(false);
                if (dbCrypto == "")
                    scope.setCryptoVar($state.router.stateProvider.$get().params.db1);
                if ($state.router.stateProvider.$get().current.name != scope.retornoElemSidebar(objeto.area).TAA_ROTA)
                    config.idaAoComponente(objeto);
                else if ($state.router.stateProvider.$get().current.name == scope.retornoElemSidebar(objeto.area).TAA_ROTA)
                    config.estaNoComponente(objeto);
                else {
                    scope.mensagemDeErroEmModal("Não foi possível abrir o arquivo.");
                    scope.goHome()
                }
            }
        } else {
            chamadaTrocaUnidade(objeto.area_local);
            scope.dados_push = objeto
        }
    };
    return {
        acaoRedirecionamento: processoPrincipal,
        trocaDeUnidade: trocaDeUnidade
    }
}
]);
$(window).ready(function () {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.widthS = $(window).width();
    scop.altura = $(window).height();
    scop.mudanca_end_count = 10;
    if (scop.screenW == undefined && scop.widthS < 576)
        scop.screenW = 0;
    else if (scop.screenW == undefined && 576 <= scop.widthS && scop.widthS < 768)
        scop.screenW = 1;
    else if (scop.screenW == undefined && 768 <= scop.widthS && scop.widthS < 992)
        scop.screenW = 2;
    else if (scop.screenW == undefined && 992 <= scop.widthS && scop.widthS < 1200)
        scop.screenW = 3;
    else if (scop.screenW == undefined && 1200 <= scop.widthS)
        scop.screenW = 4;
    else
        ; scop.$apply()
});
$(window).resize(function () {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.widthS = $(window).width();
    if (scop.widthS < 576)
        scop.screenW = 0;
    else if (576 <= scop.widthS && scop.widthS < 768)
        scop.screenW = 1;
    else if (768 <= scop.widthS && scop.widthS < 992)
        scop.screenW = 2;
    else if (992 <= scop.widthS && scop.widthS < 1200)
        scop.screenW = 3;
    else if (1200 <= scop.widthS)
        scop.screenW = 4;
    else
        ; scop.$apply()
});
$(".rotateIcon").click(function () {
    $(this).toggleClass("down")
});
const setToClipboard = async (blob) => {
    const data = [new ClipboardItem({
        [blob.type]: blob
    })];
    await navigator.clipboard.write(data)
}
    ;
function callQRCode(txtAcao, panel) {
    scop = angular.element("#AppController").scope();
    $(".modal-backdrop").fadeOut();
    $("body").removeClass("modal-open");
    $("#modalResposta").modal("hide");
    scop.QRCODE(txtAcao);
    scop.movePanel(panel, 0, null, 0, 0)
}
function irTelaInicial() {
    $("div.alerts.alert").hide();
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.hideLoader = false;
    scop.ReloadAll()
}
function avatarReloadTela() {
    let xhrObj2 = new XMLHttpRequest;
    let url = RemoteURL + "inicio.cfm?instance=" + dbCrypto;
    let params = encodeURI("");
    let dataAvatar = scop.dados.AVATAR;
    scop.hideLoader = false;
    xhrObj2.onload = (resposta) => {
        try {
            let resp = JSON.parse(resposta.currentTarget.response);
            scop.dados = resp;
            if (scop.dados.CONTROLE.STATUS === 0 && scop.dados.CONTROLE.REDIRECIONA === 1)
                $timeout(function () {
                    $window.location = scop.dados.CONTROLE.CAMINHO.replace("index.html", $scope.AppMobile && $scope.indexver > 3 ? "index_app.html" : "index.html") + $scope.urlQueryString
                }, 3E3);
            scop.alocar_dados(resposta);
            if (scop.componenteAtual.cropper) {
                scop.componenteAtual.cropper.destroy();
                delete scop.componenteAtual.cropper;
                const elementoAntigo = angular.element(".cropper-container.cropper-bg");
                if (elementoAntigo)
                    angular.element(".cropper-container.cropper-bg").remove()
            }
            scop.componenteAtual.mostrarAvatar = true;
            scop.componenteAtual.txtBrowse = [];
            angular.element(".modal-header .close").css("display", "");
            scop.timeout(() => {
                scop.adicionaAvatar(dataAvatar);
                scop.$apply()
            }
            )
        } catch (error) {
            scop.busy = false;
            scop.hide = false;
            scop.hideLoader = true;
            scop.errRet(true)
        }
    }
        ;
    xhrObj2.onerror = (err) => {
        scop.busy = false;
        scop.hide = false;
        scop.hideLoader = true;
        angular.element(document.getElementById("AppController")).scope().errRet(true)
    }
        ;
    xhrObj2.open("POST", url, true);
    xhrObj2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhrObj2.send(params)
}
function irTelaInicialSemReload() {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.hideLoader = false;
    if (scop.dados.AVATAR)
        scop.adicionaAvatar(scop.dados.AVATAR);
    scop.goHome()
}
function formSignUP(c) {
    scop = angular.element(document.getElementById("AppController")).scope();
    if (c === false) {
        scop.dados.CONTROLE.STATUS = null;
        scop.view_box = c;
        scop.insert_box = c;
        scop.hideFilter = true;
        scop.form1Show = false;
        scop.modalAlertShow = false;
        window.scrollTo(0, 0);
        scop.execute(1, scop.mudanca_end_count);
        $(".modal-backdrop").fadeOut();
        $("body").removeClass("modal-open");
        $("#modalResposta").modal("hide")
    } else {
        scop.FormShow(c);
        scop.dados.CONTROLE.STATUS = null;
        scop.form1Show = true;
        $(".modal-backdrop").fadeOut();
        $("body").removeClass("modal-open");
        $("#modalResposta").modal("hide");
        $("#alerta").hide()
    }
    scop.$apply()
}
function reloadPrincipal() {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.formData = {};
    scop.infinite_scroll_kill = false;
    scop.start_count = "";
    scop.end_count = "";
    scop.items = "";
    scop.items = [];
    scop.execute(1, 5);
    window.scrollTo(0, 0);
    scop.panel = scop.dados.ALERTA.PANEL
}
function reloadPrincipalComponenteAtual() { }
async function reloadPrincipalConvite(vis_id) {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.paramHeaders.qrCode = await scop.dados.Dados_Convite;
    scop.paramHeaders.photo_modal_FILELINK = await scop.dados.Dados_Convite;
    scop.paramHeaders.photo_modal_ID_VISITANTE = await scop.dados.Dados_Visita;
    scop.paramHeaders.photo_modal_ID_APE = await scop.dados.Dados_Pessoa;
    scop.paramHeaders.photo_modal_Email = await scop.dados.Dados_Email;
    scop.formData = {};
    scop.infinite_scroll_kill = false;
    scop.start_count = "";
    scop.end_count = "";
    scop.items = "";
    scop.items = [];
    scop.panel = scop.dados.ALERTA.PANEL;
    scop.execute(1, 5, false);
    window.scrollTo(0, 0);
    setTimeout(() => {
        scop.photo_modal()
    }
    )
}
function baixa_pdf_consulta_acesso(CRYPTOPDF, DATA) {
    scop = angular.element(document.getElementById("AppController")).scope();
    setTimeout(function () {
        scop.openDoc(CRYPTOPDF, "application/pdf", "Termo_" + DATA.replace("-", "_").replace("-", "_").substr(0, 10) + ".pdf", "", 1)
    }, 700)
}
function reloadDetalhe_correspondenciaPorteiro(ID_UNIDADE, ID_PESSOA, NOME_PESSOA) {
    scop = angular.element(document.getElementById("AppController")).scope();
    scop.scrollChange(false);
    scop.paramHeaders.id_pessoa = ID_PESSOA;
    scop.paramHeaders.id_unidade = ID_UNIDADE;
    scop.paramHeaders.txtAcao = 1;
    scop.paramHeaders.chkPsq = 0;
    scop.paramHeaders.retornoPesquisa = NOME_PESSOA
}
var scop = angular.element(document.getElementById("AppController")).scope();
function selectColor() {
    var id = scop.dados.DADOS_CALENDARIO_Exitentes[0].APE_OUTROS;
    $("#" + id).addClass("cor_atual_focusOn")
}
angular.element(document).ready(function () {
    setTimeout(function () {
        $(".sidebar-navigation").perfectScrollbar()
    }, 300)
});
$(document).on("focus", ".form-type-material .form-control:not(.bootstrap-select)", function () {
    materialDoFloat($(this))
});
$(document).on("focusout", ".form-type-material .form-control:not(.bootstrap-select)", function () {
    if ($(this).val() === "")
        materialNoFloat($(this))
});
$(".form-type-material .form-control").each(function () {
    if ($(this).val().length > 0) {
        if ($(this).is('[data-provide~="selectpicker"]'))
            return;
        materialDoFloat($(this))
    }
});
function materialDoFloat(e) {
    if (e.parent(".input-group-input").length)
        e.parent(".input-group-input").addClass("do-float");
    else
        e.closest(".form-group").addClass("do-float")
}
function materialNoFloat(e) {
    if (e.parent(".input-group-input").length)
        e.parent(".input-group-input").removeClass("do-float");
    else
        e.closest(".form-group").removeClass("do-float")
}
function prevDefault(e) {
    try {
        e = e || window.event;
        if (e.preventDefault)
            e.preventDefault();
        e.returnValue = false
    } catch (error) { }
}
function disableScroll() {
    if (window.addEventListener)
        window.addEventListener("DOMMouseScroll", prevDefault, false);
    document.addEventListener("wheel", prevDefault, {
        passive: false
    });
    document.addEventListener("touchmove", prevDefault, {
        passive: false
    });
    document.addEventListener("scroll", prevDefault, {
        passive: false
    });
    window.onwheel = prevDefault;
    window.onmousewheel = document.onmousewheel = prevDefault;
    window.ontouchmove = prevDefault
}
function enableScroll() {
    if (window.removeEventListener)
        window.removeEventListener("DOMMouseScroll", prevDefault, false);
    document.removeEventListener("wheel", prevDefault, {
        passive: false
    });
    document.removeEventListener("touchmove", prevDefault, {
        passive: false
    });
    document.removeEventListener("scroll", prevDefault, {
        passive: false
    });
    window.onwheel = null;
    window.onmousewheel = document.onmousewheel = null;
    window.ontouchmove = null
}
$(window).scroll(function () {
    if ($(this).scrollTop() > 50 && scop.paramHeaders.tela_inicial == true && scop.count_window == 0) {
        scop.count_window += 1;
        try {
            if (scop.mySwiperCardInfoGeral)
                scop.mySwiperCardInfoGeral.destroy(true, true)
        } catch (e) {
            console.log(e.message)
        }
        scop.qtd_slides_per_view_768 = "";
        scop.qtd_slides_per_view_1200 = "";
        scop.qtd_slides_per_view_3000 = "";
        scop.qtd_space_between_768 = "";
        scop.qtd_space_between_1200 = "";
        scop.qtd_space_between_3000 = "";
        scop.time_auto_play = "";
        if (scop.carrega_mural_card == undefined) {
            scop.qtd_slides_per_view_768 = 1;
            scop.qtd_slides_per_view_1200 = 1;
            scop.qtd_slides_per_view_3000 = 1;
            scop.qtd_space_between_768 = 1;
            scop.qtd_space_between_1200 = 1;
            scop.qtd_space_between_3000 = 1;
            scop.time_auto_play = 0
        } else if (scop.carrega_mural_card.length > 3) {
            scop.qtd_slides_per_view_768 = 1;
            scop.qtd_slides_per_view_1200 = 2;
            scop.qtd_slides_per_view_3000 = 3;
            scop.qtd_space_between_768 = 1;
            scop.qtd_space_between_1200 = 20;
            scop.qtd_space_between_3000 = 50;
            scop.time_auto_play = 2E3
        } else if (scop.carrega_mural_card.length == 3) {
            scop.qtd_slides_per_view_768 = 1;
            scop.qtd_slides_per_view_1200 = 2;
            scop.qtd_slides_per_view_3000 = 3;
            scop.qtd_space_between_768 = 1;
            scop.qtd_space_between_1200 = 20;
            scop.qtd_space_between_3000 = 50;
            if (scop.screenW < 2)
                scop.time_auto_play = 2E3;
            else if (scop.screenW == 2 || scop.screenW == 3)
                scop.time_auto_play = 2E3;
            else if (scop.screenW > 3)
                scop.time_auto_play = 0
        } else if (scop.carrega_mural_card.length == 2) {
            scop.qtd_slides_per_view_768 = 1;
            scop.qtd_slides_per_view_1200 = 2;
            scop.qtd_slides_per_view_3000 = 2;
            scop.qtd_space_between_768 = 1;
            scop.qtd_space_between_1200 = 20;
            scop.qtd_space_between_3000 = 20;
            if (scop.screenW < 2)
                scop.time_auto_play = 2E3;
            else if (scop.screenW == 2 || scop.screenW == 3)
                scop.time_auto_play = 0;
            else if (scop.screenW > 3)
                scop.time_auto_play = 0
        } else if (scop.carrega_mural_card.length == 1) {
            scop.qtd_slides_per_view_768 = 1;
            scop.qtd_slides_per_view_1200 = 1;
            scop.qtd_slides_per_view_3000 = 1;
            scop.qtd_space_between_768 = 1;
            scop.qtd_space_between_1200 = 1;
            scop.qtd_space_between_3000 = 1;
            scop.time_auto_play = 0
        }
        scop.mySwiperCardInfoGeral = new Swiper(".swiper-container-infoCard", {
            observer: true,
            loop: false,
            pagination: ".swiper-pagination",
            paginationClickable: true,
            autoplay: scop.time_auto_play,
            autoplayDisableOnInteraction: true,
            breakpoints: {
                768: {
                    slidesPerView: scop.qtd_slides_per_view_768,
                    spaceBetween: scop.qtd_space_between_768
                },
                1200: {
                    slidesPerView: scop.qtd_slides_per_view_1200,
                    spaceBetween: scop.qtd_space_between_1200
                },
                3E3: {
                    slidesPerView: scop.qtd_slides_per_view_3000,
                    spaceBetween: scop.qtd_space_between_3000
                }
            },
            onClick: function (sw, e) {
                sw.stopAutoplay(),
                    e.preventDefault()
            }
        })
    }
});
function enableScrolling() {
    window.onscroll = function () { }
}
function remoteUrlReplace(str) {
    let nStr = str.replace("/consulta/novo/", "/");
    nStr = nStr.replace("/app/", "/");
    return nStr
}
class QrScanner {
    static hasCamera() {
        return navigator.mediaDevices.enumerateDevices().then((devices) => devices.some((device) => device.kind === "videoinput")).catch(() => false)
    }
    constructor(video, onDecode, canvasSize = QrScanner.DEFAULT_CANVAS_SIZE) {
        this.$video = video;
        this.$canvas = document.createElement("canvas");
        this._onDecode = onDecode;
        this._active = false;
        this._paused = false;
        this.$canvas.width = canvasSize;
        this.$canvas.height = canvasSize;
        this._sourceRect = {
            x: 0,
            y: 0,
            width: canvasSize,
            height: canvasSize
        };
        this._onCanPlay = this._onCanPlay.bind(this);
        this._onPlay = this._onPlay.bind(this);
        this._onVisibilityChange = this._onVisibilityChange.bind(this);
        this.$video.addEventListener("canplay", this._onCanPlay);
        this.$video.addEventListener("play", this._onPlay);
        document.addEventListener("visibilitychange", this._onVisibilityChange);
        this._qrWorker = new Worker(QrScanner.WORKER_PATH)
    }
    destroy() {
        this.$video.removeEventListener("canplay", this._onCanPlay);
        this.$video.removeEventListener("play", this._onPlay);
        document.removeEventListener("visibilitychange", this._onVisibilityChange);
        this.stop();
        this._qrWorker.postMessage({
            type: "close"
        })
    }
    start() {
        if (this._active && !this._paused)
            return Promise.resolve();
        if (window.location.protocol !== "https:")
            console.warn("The camera stream is only accessible if the page is transferred via https.");
        this._active = true;
        this._paused = false;
        if (document.hidden)
            return Promise.resolve();
        clearTimeout(this._offTimeout);
        this._offTimeout = null;
        if (this.$video.srcObject) {
            this.$video.play();
            return Promise.resolve()
        }
        let facingMode = "environment";
        return this._getCameraStream("environment", true).catch(() => {
            facingMode = "user";
            return this._getCameraStream()
        }
        ).then((stream) => {
            this.$video.srcObject = stream;
            this._setVideoMirror(facingMode)
        }
        ).catch((e) => {
            this._active = false;
            throw e;
        }
        )
    }
    stop() {
        this.pause();
        this._active = false
    }
    pause() {
        this._paused = true;
        if (!this._active)
            return;
        this.$video.pause();
        if (this._offTimeout)
            return;
        this._offTimeout = setTimeout(() => {
            const track = this.$video.srcObject && this.$video.srcObject.getTracks()[0];
            if (!track)
                return;
            track.stop();
            this.$video.srcObject = null;
            this._offTimeout = null
        }
            , 300)
    }
    static scanImage(imageOrFileOrUrl, sourceRect = null, worker = null, canvas = null, fixedCanvasSize = false, alsoTryWithoutSourceRect = false) {
        let createdNewWorker = false;
        let promise = new Promise((resolve, reject) => {
            if (!worker) {
                worker = new Worker(QrScanner.WORKER_PATH);
                createdNewWorker = true;
                worker.postMessage({
                    type: "inversionMode",
                    data: "both"
                })
            }
            let timeout, onMessage, onError;
            onMessage = (event) => {
                if (event.data.type !== "qrResult")
                    return;
                worker.removeEventListener("message", onMessage);
                worker.removeEventListener("error", onError);
                clearTimeout(timeout);
                if (event.data.data !== null)
                    resolve(event.data.data);
                else
                    reject("QR code not found.")
            }
                ;
            onError = (e) => {
                worker.removeEventListener("message", onMessage);
                worker.removeEventListener("error", onError);
                clearTimeout(timeout);
                const errorMessage = !e ? "Unknown Error" : e.message || e;
                reject("Scanner error: " + errorMessage)
            }
                ;
            worker.addEventListener("message", onMessage);
            worker.addEventListener("error", onError);
            timeout = setTimeout(() => onError("timeout"), 3E4);
            QrScanner._loadImage(imageOrFileOrUrl).then((image) => {
                const imageData = QrScanner._getImageData(image, sourceRect, canvas, fixedCanvasSize);
                worker.postMessage({
                    type: "decode",
                    data: imageData
                }, [imageData.data.buffer])
            }
            ).catch(onError)
        }
        );
        if (sourceRect && alsoTryWithoutSourceRect)
            promise = promise.catch(() => QrScanner.scanImage(imageOrFileOrUrl, null, worker, canvas, fixedCanvasSize));
        promise = promise.finally(() => {
            if (!createdNewWorker)
                return;
            worker.postMessage({
                type: "close"
            })
        }
        );
        return promise
    }
    setGrayscaleWeights(red, green, blue, useIntegerApproximation = true) {
        this._qrWorker.postMessage({
            type: "grayscaleWeights",
            data: {
                red,
                green,
                blue,
                useIntegerApproximation
            }
        })
    }
    setInversionMode(inversionMode) {
        this._qrWorker.postMessage({
            type: "inversionMode",
            data: inversionMode
        })
    }
    _onCanPlay() {
        this._updateSourceRect();
        this.$video.play()
    }
    _onPlay() {
        this._updateSourceRect();
        this._scanFrame()
    }
    _onVisibilityChange() {
        if (document.hidden)
            this.pause();
        else if (this._active)
            this.start()
    }
    _updateSourceRect() {
        const smallestDimension = Math.min(this.$video.videoWidth, this.$video.videoHeight);
        const sourceRectSize = Math.round(2 / 3 * smallestDimension);
        this._sourceRect.width = this._sourceRect.height = sourceRectSize;
        this._sourceRect.x = (this.$video.videoWidth - sourceRectSize) / 2;
        this._sourceRect.y = (this.$video.videoHeight - sourceRectSize) / 2
    }
    _scanFrame() {
        if (!this._active || this.$video.paused || this.$video.ended)
            return false;
        requestAnimationFrame(() => {
            QrScanner.scanImage(this.$video, this._sourceRect, this._qrWorker, this.$canvas, true).then(this._onDecode, (error) => {
                if (this._active && error !== "QR code not found.")
                    console.log(error)
            }
            ).then(() => this._scanFrame())
        }
        )
    }
    _getCameraStream(facingMode, exact = false) {
        const constraintsToTry = [{
            width: {
                min: 1024
            }
        }, {
            width: {
                min: 768
            }
        }, {}];
        if (facingMode) {
            if (exact)
                facingMode = {
                    exact: facingMode
                };
            constraintsToTry.forEach((constraint) => constraint.facingMode = facingMode)
        }
        return this._getMatchingCameraStream(constraintsToTry)
    }
    _getMatchingCameraStream(constraintsToTry) {
        if (constraintsToTry.length === 0)
            return Promise.reject("Camera not found.");
        return navigator.mediaDevices.getUserMedia({
            video: constraintsToTry.shift()
        }).catch(() => this._getMatchingCameraStream(constraintsToTry))
    }
    _setVideoMirror(facingMode) {
        const scaleFactor = facingMode === "user" ? -1 : 1;
        this.$video.style.transform = "scaleX(" + scaleFactor + ")"
    }
    static _getImageData(image, sourceRect = null, canvas = null, fixedCanvasSize = false) {
        canvas = canvas || document.createElement("canvas");
        const sourceRectX = sourceRect && sourceRect.x ? sourceRect.x : 0;
        const sourceRectY = sourceRect && sourceRect.y ? sourceRect.y : 0;
        const sourceRectWidth = sourceRect && sourceRect.width ? sourceRect.width : image.width || image.videoWidth;
        const sourceRectHeight = sourceRect && sourceRect.height ? sourceRect.height : image.height || image.videoHeight;
        if (!fixedCanvasSize && (canvas.width !== sourceRectWidth || canvas.height !== sourceRectHeight)) {
            canvas.width = sourceRectWidth;
            canvas.height = sourceRectHeight
        }
        const context = canvas.getContext("2d", {
            alpha: false
        });
        context.imageSmoothingEnabled = false;
        context.drawImage(image, sourceRectX, sourceRectY, sourceRectWidth, sourceRectHeight, 0, 0, canvas.width, canvas.height);
        return context.getImageData(0, 0, canvas.width, canvas.height)
    }
    static _loadImage(imageOrFileOrUrl) {
        if (imageOrFileOrUrl instanceof HTMLCanvasElement || imageOrFileOrUrl instanceof HTMLVideoElement || window.ImageBitmap && imageOrFileOrUrl instanceof window.ImageBitmap || window.OffscreenCanvas && imageOrFileOrUrl instanceof window.OffscreenCanvas)
            return Promise.resolve(imageOrFileOrUrl);
        else if (imageOrFileOrUrl instanceof Image)
            return QrScanner._awaitImageLoad(imageOrFileOrUrl).then(() => imageOrFileOrUrl);
        else if (imageOrFileOrUrl instanceof File || imageOrFileOrUrl instanceof URL || typeof imageOrFileOrUrl === "string") {
            const image = new Image;
            if (imageOrFileOrUrl instanceof File)
                image.src = URL.createObjectURL(imageOrFileOrUrl);
            else
                image.src = imageOrFileOrUrl;
            return QrScanner._awaitImageLoad(image).then(() => {
                if (imageOrFileOrUrl instanceof File)
                    URL.revokeObjectURL(image.src);
                return image
            }
            )
        } else
            return Promise.reject("Unsupported image type.")
    }
    static _awaitImageLoad(image) {
        return new Promise((resolve, reject) => {
            if (image.complete && image.naturalWidth !== 0)
                resolve();
            else {
                let onLoad, onError;
                onLoad = () => {
                    image.removeEventListener("load", onLoad);
                    image.removeEventListener("error", onError);
                    resolve()
                }
                    ;
                onError = () => {
                    image.removeEventListener("load", onLoad);
                    image.removeEventListener("error", onError);
                    reject("Image load error")
                }
                    ;
                image.addEventListener("load", onLoad);
                image.addEventListener("error", onError)
            }
        }
        )
    }
}
QrScanner.DEFAULT_CANVAS_SIZE = 400;
QrScanner.WORKER_PATH = RemoteURL + "js/qr-scanner-worker.min.js";
function includeScript(path, id) {
    var node = document.createElement("script"), okHandler, errHandler;
    node.type = "text/javascript";
    node.src = path;
    node.id = id;
    okHandler = function () {
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    errHandler = function () {
        if (!window.navigator.onLine)
            scop.errRet(false);
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    node.addEventListener("load", okHandler);
    node.addEventListener("error", errHandler);
    if (!isMyScriptLoaded(path)) {
        document.head.appendChild(node);
        document.getElementById(id).remove()
    }
}
function includeScriptModule(path, id) {
    var node = document.createElement("script"), okHandler, errHandler;
    node.type = "text/javascript";
    node.src = path;
    node.id = id;
    okHandler = function () {
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    errHandler = function () {
        if (!window.navigator.onLine)
            scop.errRet(false);
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    node.addEventListener("load", okHandler);
    node.addEventListener("error", errHandler);
    if (!isMyScriptLoaded(path)) {
        document.head.appendChild(node);
        document.getElementById(id).remove()
    }
}
function includeScriptpPermanente(path, id) {
    if (isMyScriptLoaded(path))
        return;
    var node = document.createElement("script"), okHandler, errHandler;
    node.type = "text/javascript";
    node.src = path;
    node.id = id;
    okHandler = function () {
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    errHandler = function () {
        if (!window.navigator.onLine)
            scop.errRet(false);
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    node.addEventListener("load", okHandler);
    node.addEventListener("error", errHandler);
    document.head.appendChild(node)
}
function includeCSS(path) {
    var node = document.createElement("link"), okHandler, errHandler;
    node.rel = "stylesheet";
    node.href = path;
    node.id = "css_componente";
    okHandler = function () {
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    errHandler = function () {
        if (!window.navigator.onLine)
            scop.errRet(false);
        this.removeEventListener("load", okHandler);
        this.removeEventListener("error", errHandler)
    }
        ;
    node.addEventListener("load", okHandler);
    node.addEventListener("error", errHandler);
    if (!isMyCSSLoaded(path))
        document.head.appendChild(node)
}
function isMyScriptLoaded(url) {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length; i--;)
        if (scripts[i].src == url)
            return true;
    return false
}
function isMyCSSLoaded(url) {
    let styles = document.styleSheets;
    for (let i = 0; i < styles.length; i++)
        if (styles[i].href == url)
            return true;
    return false
}
function convertToPNG(image) {
    let canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    let context = canvas.getContext("2d");
    return base64ToBlob(canvas.toDataURL("image/png").split(",")[1])
}
function base64ToBlob(base64) {
    const contentType = "image/png";
    const sliceSize = 512;
    const byteCharacters = atob(base64);
    const byteArrays = [];
    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);
        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++)
            byteNumbers[i] = slice.charCodeAt(i);
        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray)
    }
    const blob = new Blob(byteArrays, {
        type: contentType
    });
    return blob
}
Date.prototype.addDate = function (interval, units) {
    let date = this;
    let ret = new Date(date);
    let checkRollover = function () {
        if (ret.getDate() != date.getDate())
            ret.setDate(0)
    };
    switch (String(interval).toLowerCase()) {
        case "year":
            ret.setFullYear(ret.getFullYear() + units);
            checkRollover();
            break;
        case "quarter":
            ret.setMonth(ret.getMonth() + 3 * units);
            checkRollover();
            break;
        case "month":
            ret.setMonth(ret.getMonth() + units);
            checkRollover();
            break;
        case "week":
            ret.setDate(ret.getDate() + 7 * units);
            break;
        case "day":
            ret.setDate(ret.getDate() + units);
            break;
        case "hour":
            ret.setTime(ret.getTime() + units * 36E5);
            break;
        case "minute":
            ret.setTime(ret.getTime() + units * 6E4);
            break;
        case "second":
            ret.setTime(ret.getTime() + units * 1E3);
            break;
        default:
            ret = undefined;
            break
    }
    return ret
}
    ;
function encodeRFC5987ValueChars(str) {
    return encodeURIComponent(str).replace(/['()]/g, escape).replace(/\*/g, "%2A").replace(/%(?:7C|60|5E)%/g, unescape)
}
function removeCookie(nome) {
    document.cookie = nome + "=; Max-Age=-99999999; path=/; domain=.brcondominio.com.br;";
    document.cookie = nome + "=; Max-Age=-99999999; path=/; domain=.;";
    document.cookie = nome + "=; Max-Age=-99999999; path=/;";
    document.cookie = nome + "=; Max-Age=-99999999;"
}
;