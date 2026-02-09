import React from "react";
import { RxCross1 } from "react-icons/rx";
import "./PostCard.css"

const PostCard = ({post, onRemove}) =>{
    const default_image = "https://thumbs.dreamstime.com/b/autumn-nature-landscape-colorful-forest-autumn-nature-landscape-colorful-forest-morning-sunlight-131400332.jpg"
    const handleRemove = () =>{
        onRemove(post.id)
    }
    return (
        <div className="post-card">
            <button className="remove-btn" onClick={handleRemove}><RxCross1 /></button>
            <h3 className="post-title" >{post.title}</h3>
            <p className="post-body">{post.body}</p>
            <img src={default_image} className="post-image"></img>
            <div className="post-footer">
                <span className="post-date">{new Date().toUTCString().replace("GMT" , "GMT").split(' ').slice(0,5).join(" ")}</span>
            </div>
        </div>
    )
}

export default PostCard