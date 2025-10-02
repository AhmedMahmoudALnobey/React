import {configureStore} from "@reduxjs/toolkit";
import language from "./slices/language.js";

configureStore({
    reducer: {
        isLanguage:language
    },
})