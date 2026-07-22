package com.testexpoapp.app

import android.widget.Toast
import com.facebook.react.bridge.*

class ToastModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "ToastModule"
    }

    @ReactMethod
    fun show(message: String) {
        Toast.makeText(reactContext, message, Toast.LENGTH_SHORT).show()
    }

    @ReactMethod
    fun add(a: Int, b: Int, promise: Promise) {
        promise.resolve(a + b)
    }
}