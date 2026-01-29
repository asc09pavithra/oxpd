const path = require('path');

module.exports = {
    mode: 'development',
    entry: {
        framework: {
            import: './src/framework.js',
            filename: 'oxpd2.framework.debug.js',
            library: {
                name: 'OXPd2Framework',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        domainTypes_bundle: {
            import: './src/domainTypesBundle.js',
            filename: 'oxpd2.domainTypes.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2DomainTypes',
                type: 'umd',
                umdNamedDefine: true
            }
        },        
        application_bundle: {
            import: './src/applicationBundle.js',
            filename: 'oxpd2.application.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Application',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        authentication_bundle: {
            import: './src/authenticationBundle.js',
            filename: 'oxpd2.authentication.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Authentication',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        copy_bundle: {
            import: './src/copyBundle.js',
            filename: 'oxpd2.copy.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Copy',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        device_bundle: {
            import: './src/deviceBundle.js',
            filename: 'oxpd2.device.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Device',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        deviceUsage_bundle: {
            import: './src/deviceUsageBundle.js',
            filename: 'oxpd2.deviceUsage.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2DeviceUsage',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        discovery_bundle: {
            import: './src/discoveryBundle.js',
            filename: 'oxpd2.discovery.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Discovery',
                type: 'umd',
                umdNamedDefine: true
            }            
        }, 
        jobStatistics_bundle: {
            import: './src/jobStatisticsBundle.js',
            filename: 'oxpd2.jobStatistics.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2JobStatistics',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        printJob_bundle: {
            import: './src/printJobBundle.js',
            filename: 'oxpd2.printJob.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2PrintJob',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        scanJob_bundle: {
            import: './src/scanJobBundle.js',
            filename: 'oxpd2.scanJob.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2ScanJob',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        sdkSupport_bundle: {
            import: './src/sdkSupportBundle.js',
            filename: 'oxpd2.sdkSupport.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2SdkSupport',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        security_bundle: {
            import: './src/securityBundle.js',
            filename: 'oxpd2.security.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2Security',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        solutionDiagnostics_bundle: {
            import: './src/solutionDiagnosticsBundle.js',
            filename: 'oxpd2.solutionDiagnostics.debug.js',
            dependOn: ['framework'],
            library: {
                name: 'OXPd2SolutionDiagnostics',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        solutionManager_bundle: {
            import: './src/solutionManagerBundle.js',
            filename: 'oxpd2.solutionManager.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2SolutionManager',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        supplies_bundle: {
            import: './src/suppliesBundle.js',
            filename: 'oxpd2.supplies.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2Supplies',
                type: 'umd',
                umdNamedDefine: true
            }
        },
        usbAccessories_bundle: {
            import: './src/usbAccessoriesBundle.js',
            filename: 'oxpd2.usbAccessories.debug.js',
            dependOn: ['framework', 'domainTypes_bundle'],
            library: {
                name: 'OXPd2UsbAccessories',
                type: 'umd',
                umdNamedDefine: true
            }
        },     
        oxpd2: {
            import: './src/index.js',
            filename: 'oxpd2.debug.js',
            library: {
                name: 'OXPd2',
                type: 'umd',
                umdNamedDefine: true
            }            
        }
    },
    output: {
        path: path.resolve(__dirname, 'dist', 'libdbg'),
        clean: true,
        globalObject: 'this',
    },
};