import { defineStore } from "pinia"
import { ref } from "vue";

export const useDownloaderSettingsStore = defineStore('downloader-settings',()=>{
    // Kept separate from the global settings on purpose: changing this toggle
    // on the Downloader page must not affect Bulk or Main.
    let focus_download_orig_img = ref(true);
    // Controls whether "Start Download" creates a ZIP archive instead of
    // downloading files individually.
    let download_as_zip_by_default = ref(true);

    return {
        focus_download_orig_img,
        download_as_zip_by_default
    }
},{
    persist: true,
})
