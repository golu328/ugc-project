import type React from "react"
import type {Project } from "../types"
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import { EllipsisIcon, ImageIcon, Loader2Icon, PlaySquareIcon, Share2Icon, Trash2Icon } from "lucide-react";
import { GhostButton, PrimaryButton } from "./Buttons";



const ProjectCard = ({gen,setGenerations, forCommunity = false} : {gen:Project, setGenerations:React.Dispatch<React.SetStateAction<Project[]>>, forCommunity?: boolean} ) => {

  const navigater = useNavigate();
  const [menuOpen , setMenuOpen] = useState(false);
  const handleDelete =async (id: string)=>{
    const confirm = window.confirm('Are you sure you want to delete this project>');
    if(!confirm) return;
    console.log(id)
  }
  const togglePublish =async (projectId: string)=>{
   console.log(projectId)
  }
  return (
    <div key={gen.id} className="mb-4 break-inside-avoid">
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition group">
                {}
          <div className={`${gen?.aspectRatio === '9:16' ? 'aspect-9/16':'aspect-video'} relative overflow-hidden`}>
            {gen.generatedImage && (
              <img src={gen.generatedImage} alt={gen.productName} className={`absolute inser-0 w-full h-fullobject-cover transition duration-500 ${gen.generatedVideo?'group-hover:opacity-0':'group-hover:scale-150'}`}/>
            )}
            {gen.generatedVideo && (
              <video src={gen.generatedVideo} muted loop playsInline className="absolute insert-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition duration-500" onMouseEnter={(e)=>e.currentTarget.play()} onMouseLeave={(e)=>e.currentTarget.pause()}/>
            )}
            {(!gen?.generatedImage&& !gen.generatedVideo)&&(
              <div className="absolute insert-0 w-full h-full flex flex-col items-center justify-center bg-black/20">
                <Loader2Icon className="size-7 animate-spin"/>
              </div>
            )}

            {/*status badges*/}
            <div className="absolute left-3 top-3 flex gap-2 items-center">
              {gen.isGenerating && (<span className="text-xs px-2 py-1 bg-yellow-600/30 rounded-full">Generating</span>)}
              {gen.isPublished && (<span className="text-xs px-2 py-1 bg-green-600/30 rounded-full">Published</span>)}
            </div>
            {/* action menu for my genrations only */ }

            {!forCommunity && (
              <div 
              onMouseDownCapture={()=>{setMenuOpen(true)}}
              onMouseLeave={()=>{setMenuOpen(false)}}
              className=" absolute right-3 top-3 sm:opacity-0 group-hover:opacity-100 transition flex items-center gap-2">
                <div className="absolute top-3 right-3">
                  <EllipsisIcon className="ml-auto bg-black/10 rounded-full p-1 size-7"/>
                </div>
                <div className="flex flex-col items-end w-32 text-sm">
                    <ul className={`text-xs ${menuOpen ? 'block': 'hidden'} overflow-hidden right-0 peer-focus:block hover:block w-40 bg-black/50 backdrop-blur text-white border border-gray-500/50 rounded-1g shadow-md mt-2 py-1 z-10`}>
                      {gen.generatedImage && <a href="#" download className="flex gap-2 items-center px-4 py-2 hover:bg-black/10 cursor-pointer"><ImageIcon size={14}/> Download Image
                      </a>}
                      {gen.generatedVideo && <a href="#" download className="flex gap-2 items-center px-4 py-2 hover:bg-black/10 cursor-pointer"><PlaySquareIcon size={14}/> Download Video
                      </a>}
                      {(gen.generatedVideo ||gen.generatedImage )&& <button
                      onClick={()=>navigator.share({url:gen.generatedVideo || gen.generatedImage, title: gen.productName, text:gen.productDescription})}
                      className="w-full flex gap-2 items-center px-4 py-2 hover:bg-black/10 cursor-ponter">
                        <Share2Icon size={14}/>Share
                        </button>}

                        <button className="w-full flex gap-2 items-center px-4 py-2 hover:bg-red-950/10 text-red-400" onClick={()=>handleDelete(gen.id)}>
                          <Trash2Icon size={14}/> Delete
                        </button>
                     
                    </ul>
                </div>
              </div>
            )}

            {/*sources images*/}
            <div className="absolute right-3 bottom-3">
              <img src={gen.uploadedImages[0]} alt="product" className=" w-16 h-16 object-cover rounded-full animate-float" />
              <img src={gen.uploadedImages[1]} alt="model" className=" w-16 h-16 object-cover rounded-full animate-float -ml-8" style={{animationDelay:'3s'}} />

            </div>
          </div>

          {/*details*/}
          <div className="p-4">
             <div className="flex items-start justifly-between gap-4">
              {/*produect name date aspectratio*/}
                   <div className="flex-1">
                    <h3 className="font-medium text-1g mb-1">{gen.productName}</h3>
                    <p className="text-sm text-gray-400">Created: {new Date(gen.createdAt).toLocaleString()}</p>
                    {gen.updatedAt && (
                      <p className="text-xs text-gray-500 mt-1">Updated: {new Date(gen.updatedAt).toLocaleString()} </p>
                    )}
                   </div>
                   <div className="text-right">
                    <div className="mt-2 flec flex-col items-end gap-1"> 
                      <span className="text-xs px-2 py-1 bg-white/5 rounded-full">Aspect:{gen.aspectRatio}</span>
                    </div>

                   </div>
             </div>
        {/*product description*/}
         {gen.productDescription && (
          <div className="mt-3">
            <p className="text-xs text-gray-400 mb-1">Description</p>
            <div className="text-sm text-gray-300 bg-white/3 p-2 rounded-md wrap-break-word">{gen.productDescription}</div>
          </div>
         )}

         {/*user prompt*/}
          {gen.userPrompt && (
          <div className="mt-3">
            <div className="text-xs text-gray-300">{gen.userPrompt}</div>
          </div>
         )}

         {/*buttons */}
         {!forCommunity && (
           <div className="mt-4 grid grid-cols-2 gap-3">
            <GhostButton className="text-xs justify-center" onClick={()=>{navigater(`/result/${gen.id}`); scrollTo(0,0)}}>
              View Details
            </GhostButton>
            <PrimaryButton onCanPlay={()=>togglePublish(gen.id)} className="rounded-md">
              {gen.isPublished? 'Unpubish' : 'Publish'}
            </PrimaryButton>
           </div>
         )}
          </div>
            
      </div>
      
    </div>
  )
}

export default ProjectCard
