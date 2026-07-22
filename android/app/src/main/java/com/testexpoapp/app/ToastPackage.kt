package com.testexpoapp.app

import com.facebook.react.*
import com.facebook.react.bridge.NativeModule
import com.facebook.react.uimanager.ViewManager

class ToastPackage : ReactPackage {

    override fun createNativeModules(
        reactContext: ReactApplicationContext
    ): List<NativeModule> {
        return listOf(
            ToastModule(reactContext)
        )
    }

    override fun createViewManagers(
        reactContext: ReactApplicationContext
    ): List<ViewManager<*, *>> {
        return emptyList()
    }
}