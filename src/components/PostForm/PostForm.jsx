import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import {Button,Input,Select,RTE} from '../index'
import databaseService from '../../appwrite/config'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';


function PostForm({post}) {
    console.log(post);
    
    const {register,handleSubmit,control,setValue,watch,getValues} = useForm({
        
        defaultValues:{
            title: post ? post.title : '',
            slug: post ? post.slug : '',
            content: post ? post.content : '',
            status: post ? post.status : 'active',
        }
    })
    const navigate = useNavigate()

    const UserData = useSelector((State) => State.userData)

    
    console.log(post);
    const submit = async (data) => {
        // Update exist post
        if(post){
            
           const file =  data.image[0] ? databaseService.FileUpload(data.image[0]) : null

        //    Deleting Last File 
           if(file){
            databaseService.DeleteFile(post.featuredImage)
           }

           const DbPost = await databaseService.UpdatePost(post.$id,{...data,featuredImage: file ? file.$id : undefined,
            
           })
           if (DbPost){
            navigate(`/post/${DbPost.$id}`)
           }



        // CREATE NEW POST

        } else {
            console.log("DATA in POST FORM :: ",data);
            const file = await databaseService.FileUpload(data.image[0])

            if (file){
                const fileId =  file.$id
                console.log("DATA FEATURED IMAGE",data.featuredImage);
                data.featuredImage = fileId
                const dbPost = await databaseService.CreatePost({...data,userId: UserData.$id})
                console.log("dbPost",dbPost);
              
                    if(dbPost){
                        navigate(`/post/${dbPost.$id}`)
              }
            }

        }

    }

    const slugTransform = useCallback((value) => {
        if(value && typeof value === 'string') return value
        .trim()
        .toLowerCase()
        // .replace(/^[A-Za-z\d\s]+ /g,'-')
        .replace(/\s/g, "-");

        return ''
    },[])

    React.useEffect(() => {
        const subscription = watch((value,{name}) => {
            if(name === 'title'){
                setValue('slug',slugTransform(value.title, {shouldValidate:true}))
            }
        })

        return () => {
            subscription.unsubscribe()
        }
    },[watch,slugTransform,setValue,])
    return ( 
    <>
     <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={databaseService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    </> );
}

export default PostForm;