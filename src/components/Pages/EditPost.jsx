import { useNavigate, useParams } from 'react-router-dom';
import databaseService from '../../appwrite/config';
import { Container,PostForm } from '../index';
import React,{useState,useEffect} from 'react';

function EditPost() {
    const [post,setPosts] = useState(null)

    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        // console.log(slug);
        
        if(slug){
            databaseService.getPost(slug)
            .then((response) => {
                if(response) setPosts(response)
        })
        }
        else
        {
            navigate('/')
        }
    },[slug,navigate])
    console.log("UNDER EDIT POST",post);
    return post ? ( 
        <div className="py-8">
            <Container>
                <PostForm post={post}/>
            </Container>
        </div>
     ) : null
}

export default EditPost;