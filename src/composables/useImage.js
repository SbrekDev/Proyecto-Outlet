import { getDownloadURL, ref as storageRef, uploadBytesResumable } from "firebase/storage"
import { uid } from "uid"
import { computed, ref } from "vue"
import { useFirebaseStorage } from "vuefire"


export default function useImage() {

    const url = ref('')
    const storage = useFirebaseStorage()

    const onFileChange = e => {

        const file = e.target.files[0]
        const filename = uid() + '.jpg'
        const sRef = storageRef(storage, '/products/' + filename)

        // subir archivo
        const uploadtask = uploadBytesResumable(sRef, file)

        uploadtask.on('state_changed', 
            ()=>{},
            (error)=> console.log(error),
            ()=> {

                getDownloadURL(uploadtask.snapshot.ref)
                    .then((downloadURL)=>{
                        url.value = downloadURL
                    })
            }
        )

    }

    const isImageUploaded = computed(()=> {
        return url.value ? url.value : null
    })

    return {
        url,
        onFileChange,
        isImageUploaded
    }
}