import { defineStore } from "pinia"
import { ref } from "vue";

export const useDownloaderSettingsStore = defineStore('downloader-settings',()=>{
    // Kept separate from the global settings on purpose: changing this toggle
    // on the Downloader page must not affect Bulk or Main.
    let focus_download_orig_img = ref(true);

    return {
        focus_download_orig_img
    }
},{
    persist: true,
})
