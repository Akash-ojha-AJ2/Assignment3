import axios from 'axios'

const API_URL = "https://jsonplaceholder.typicode.com/posts"

export const fetchPost = async() =>{
    try {
        const response = await axios.get(API_URL);

        return response.data.slice(0,50).map(post =>({
            id: post.id,
            title: post.title.length>50?post.title.substring(0,50)+"..." : post.title,
            body: post.body.length>200?post.body.substring(0,200)+"..." : post.body,
            date : new Date(),
        }))
    } catch (error) {
        console.log(error);
        throw(error);
    }
};
