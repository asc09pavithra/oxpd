const path = require('path');

module.exports = {
    mode: 'production',
    devtool: 'source-map',
    entry: {
        framework: {
            import: './src/framework.js',
            filename: 'oxpd2.framework.js',
            library: {
                name: 'OXPd2Framework',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        domainTypes_bundle: {
            import: './src/domainTypesBundle.js',
            filename: 'oxpd2.domainTypes.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2DomainTypes',
                type: 'umd',
                umdNamedDefine: true
            }
        },        
        application_bundle: {
            import: './src/applicationBundle.js',
            filename: 'oxpd2.application.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Application',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        authentication_bundle: {
            import: './src/authenticationBundle.js',
            filename: 'oxpd2.authentication.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Authentication',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        copy_bundle: {
            import: './src/copyBundle.js',
            filename: 'oxpd2.copy.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Copy',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        device_bundle: {
            import: './src/deviceBundle.js',
            filename: 'oxpd2.device.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Device',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        deviceUsage_bundle: {
            import: './src/deviceUsageBundle.js',
            filename: 'oxpd2.deviceUsage.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2DeviceUsage',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        discovery_bundle: {
            import: './src/discoveryBundle.js',
            filename: 'oxpd2.discovery.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Discovery',
                type: 'umd',
                umdNamedDefine: true
            }            
        }, 
        jobStatistics_bundle: {
            import: './src/jobStatisticsBundle.js',
            filename: 'oxpd2.jobStatistics.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2JobStatistics',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        printJob_bundle: {
            import: './src/printJobBundle.js',
            filename: 'oxpd2.printJob.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2PrintJob',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        scanJob_bundle: {
            import: './src/scanJobBundle.js',
            filename: 'oxpd2.scanJob.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2ScanJob',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        sdkSupport_bundle: {
            import: './src/sdkSupportBundle.js',
            filename: 'oxpd2.sdkSupport.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2SdkSupport',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        security_bundle: {
            import: './src/securityBundle.js',
            filename: 'oxpd2.security.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Security',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        solutionDiagnostics_bundle: {
            import: './src/solutionDiagnosticsBundle.js',
            filename: 'oxpd2.solutionDiagnostics.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2SolutionDiagnostics',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        solutionManager_bundle: {
            import: './src/solutionManagerBundle.js',
            filename: 'oxpd2.solutionManager.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2SolutionManager',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        supplies_bundle: {
            import: './src/suppliesBundle.js',
            filename: 'oxpd2.supplies.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Supplies',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        usbAccessories_bundle: {
            import: './src/usbAccessoriesBundle.js',
            filename: 'oxpd2.usbAccessories.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2UsbAccessories',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        oxpd2: {
            import: './src/index.js',
            filename: 'oxpd2.js',
            library: {
                name: 'OXPd2',
                type: 'umd',
                umdNamedDefine: true
            }            
        }
    },
    output: {
        path: path.resolve(__dirname, 'dist', 'lib'),
        clean: true,
        globalObject: 'this',
    },
};