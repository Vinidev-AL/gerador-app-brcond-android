module.exports = function(context) {
  //hook: 'after_platform_add'
  var fs = require('fs')
  var path = require('path');

  var platformRoot = path.join(context.opts.projectRoot, 'platforms/android');
  var manifestFile = path.join(platformRoot, 'app/build.gradle');

  console.log("Platform ROOT: " + platformRoot);
  console.log("Platform File: " + manifestFile);

  // If manifest file exists
  if (fs.existsSync(manifestFile)) {
    console.log("Platform file exists");

    // Read manifest file
    fs.readFile(manifestFile, 'utf8', function (err, data) {
      if (err) {
        throw new Error('Unable to find File: ' + err);
      }

      // Remove any current GPS settings
    data = data.replace("main.java.srcDirs += 'src/main/kotlin'", "main.java.srcDirs += 'src/main/kotlin'\n\t}\n\n\tconfigurations {\n\t\tall*.exclude group: 'com.google.zxing'");

      // Replace manifest file with updated version
      if(data){
        fs.writeFile(manifestFile, data, 'utf8', function (err) {
          if (err) throw new Error('Unable to write File: ' + err);
        })
      }
      console.log(data);
    });
  } else {
    console.log("Platform file DOES NOT exist");
  }
};


/*
module.exports = context => {
    return new Promise(resolve => {
        const start = Date.now();
          var fs = require('fs'),
              path = require('path');
//Barcode
          var platformRoot = path.join(context.opts.projectRoot, 'plugins/cordova-plugin-barcodescanner');
          var manifestFile = path.join(platformRoot, 'plugin.xml');

          console.log("Platform ROOT: " + platformRoot);
          console.log("File: " + manifestFile);

          // If manifest file exists
          if (fs.existsSync(manifestFile)) {
            console.log("File exists");

            // Read manifest file
            fs.readFile(manifestFile, 'utf8', function (err, data) {
              if (err) {
                throw new Error('Unable to find File: ' + err);
              }
//console.log('inicio: ',data);
              // Remove any current GPS settings
              data = data.replace(/<uses-feature android:name="android.hardware.camera" android:required="false"\/>/g, '');
              // Replace manifest file with updated version
              if(data){
                fs.writeFile(manifestFile, data, 'utf8', function (err) {
                  if (err) throw new Error('Unable to write File: ' + err);
                })
              }
              console.log(data);
            });
          } else {
            console.log("File DOES NOT exist");
          };    
       
/*
          var platformRoot = path.join(context.opts.projectRoot, 'platforms/android');
          var manifestFile = path.join(platformRoot, 'app/src/main/AndroidManifest.xml');

          console.log("Platform ROOT: " + platformRoot);
          console.log("Manifest file: " + manifestFile);

          // If manifest file exists
          if (fs.existsSync(manifestFile)) {
            console.log("Manifest file exists");

            // Read manifest file
            fs.readFile(manifestFile, 'utf8', function (err, data) {
              if (err) {
                throw new Error('Unable to find AndroidManifest.xml: ' + err);
              }
//console.log('inicio: ',data);
              // Remove any current GPS settings
              data = data.replace(/<uses-feature android:name="android.hardware.camera" \/>/g, '');
              data = data.replace(/<uses-feature android:name="android.hardware.camera" android:required="false" \/>/g, '');
              data = data.replace(/<uses-permission android:maxSdkVersion="18" android:name="android.permission.BLUETOOTH" \/>/g, '');
              // Add GPS uses-feature (setting to required false)
              data = data.replace("</manifest>", '<uses-feature android:name="android.hardware.camera" \/>\n</manifest>');

              // Replace manifest file with updated version
              if(data){
                fs.writeFile(manifestFile, data, 'utf8', function (err) {
                  if (err) throw new Error('Unable to write AndroidManifest.xml: ' + err);
                })
              }
              console.log(data);
            });
          } else {
            console.log("Manifest file DOES NOT exist");
          };    
          
        setTimeout(() => resolve(Date.now() - start));
    }).then(msWaited => {
        console.log(`${context.scriptLocation} waited ${msWaited} ms`);
    });
};
*/
/*
    
    
    #!/usr/bin/env node

module.exports = function(context) {
  hook: 'after_platform_add'
  var fs = require('fs'),
      path = require('path');

  var platformRoot = path.join(context.opts.projectRoot, 'platforms/android');
  var manifestFile = path.join(platformRoot, 'app/src/main/AndroidManifest.xml');

  console.log("Platform ROOT: " + platformRoot);
  console.log("Manifest file: " + manifestFile);

  // If manifest file exists
  if (fs.existsSync(manifestFile)) {
    console.log("Manifest file exists");

    // Read manifest file
    fs.readFile(manifestFile, 'utf8', function (err, data) {
      if (err) {
        throw new Error('Unable to find AndroidManifest.xml: ' + err);
      }

      // Remove any current GPS settings
      data = data.replace(/<uses-feature android:name="android.hardware.camera" \/>/g, '');
      //data = data.replace(/<uses-feature android:name="android.hardware.location.gps" android:required="false" \/>/g, '');

      // Add GPS uses-feature (setting to required false)
      data = data.replace("</manifest>", 
        '\t<uses-feature android:name="android.hardware.camera" \/>\n</manifest>');

      // Replace manifest file with updated version
      if(data){
        fs.writeFile(manifestFile, data, 'utf8', function (err) {
          if (err) throw new Error('Unable to write AndroidManifest.xml: ' + err);
        })
      }
    });
  } else {
    console.log("Manifest file DOES NOT exist");
  }
};
*/