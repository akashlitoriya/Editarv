import React, { useMemo } from 'react'
import { GoFileMedia } from "react-icons/go";

const ProjectPreview = ({ galleryList }) => {
    console.log("GALLERY LIST : ", galleryList);
    const renderEmpty = () => (
        <div className="flex flex-col justify-center items-center gap-2">
            <GoFileMedia className='text-5xl mx-auto'/>
            <h1 className='text-sm font-semibold text-gray-500'>Add file to view preview</h1>
        </div>
    );

    const renderPreview = useMemo(() => {
        if (!galleryList || galleryList.length === 0) return null;
        
        const file = galleryList[0];
        const fileUrl = URL.createObjectURL(file);
        
        if(file.type.startsWith("image/")) {
            return <img src={fileUrl} alt="Preview" className="max-w-full max-h-96 object-contain" />
        }
        return <video src={fileUrl} autoPlay className="max-w-full max-h-96" />
    }, [galleryList]);
  return (
    <section className='sm:p-4 p flex justify-center items-center border border-gray-300 rounded sm:h-full overflow-hidden'>
        { galleryList && galleryList.length > 0 ? (
            renderPreview
        ) : (
            renderEmpty()
        )}
    </section>
  )
}

export default ProjectPreview