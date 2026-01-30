import { useEffect, useState } from "react";
import BlogList from "./BlogList";

const Home = () => {

    const [blogs, setBlogs] = useState(null);

    const [isPending, setIsPending] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            fetch('http://localhost:8000/blogs')
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            setBlogs(data);
            //once we get the data we need to make the loading false
            setIsPending(false);
        });
        },1000);
    },[]);

    // we can use map to loop through the blog list and display each blog

    return (
        <div className="home">
            { isPending && <div>Loading...</div> }
            {blogs && <BlogList blogs={blogs} title="All Blogs!!"/>}
        </div>
    )
}
 
export default Home;