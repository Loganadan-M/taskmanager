import React ,{useRef, useState}from "react";
import {LuUser,LuUpload,LuTrash} from "react-icons/lu"
const ProfilePhotoSelector = ({image,setImage}) => {
    const inputRef = useRef(null);
    const[previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (e) => {
        const file=e.target.files[0];
    if(file){
        // Upload the image to your server
        setImage(file);
    
        // generate a preview URL form the file
        const preview=URL.createObjectURL(file);
        // update the preview image
        setPreviewUrl(preview);
        }
    };

    const handelRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile =()=>{
        inputRef.current.click();

    };
    return (
        <div className="flex justify-center mb-6">
            <input
            type="file"
            accept="image/*"
            ref={inputRef}
            onChange={handleImageChange}
            className=""
            />
            {!image ?
            <div className="w-20 h-20 flex items-center justify-center bg-blue-100/50 rounded-full relative cursor-pointer">
                <LuUser className="text-4xl text-primary"/>
                <button 
                type="button"
                className="w-8 h-8 flex items-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
                onClick={onChooseFile}>
                    <LuUpload/>
                </button>
                </div>
                :(
                    <div className="relative">
                        <img src={previewUrl} alt="Profile Photo" 
                        className="w-20 h-20 rounded-full object-cover"/>
                        <button 
                        type="button"
                        className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 "
                        onClick={handelRemoveImage}>
                            <LuTrash/>
                        </button>
                    </div>
                )}
        </div>
    );
};

export default ProfilePhotoSelector;