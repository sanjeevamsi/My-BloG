import { useEffect, useState } from "react";
import BlogList from "./BlogList";

const Home = () => {

    const [blogs, setBlogs] = useState([
        { title: 'My new blog', body: 'lorem ipsum...', author: 'mario', id: 1 },
        { title: 'Welcome to the dojo', body: 'lorem ipsum...', author: 'yoshi', id: 2 },
        { title: 'Web dev is fun!', body: 'lorem ipsum...', author: 'mario', id: 3 }
    ]);

    const handleDelete = (id) => {
        const newBlogs = blogs.filter(blog => blog.id !== id);
        setBlogs(newBlogs)
    }

    const [name, setName] = useState('vamsi');

    const handleChange = (name) => {
        setName('sanjeev');
    }

    useEffect(() => {
        console.log("use effect ran");
    },[name]);

    // we can use map to loop through the blog list and display each blog

    return (
        <div className="home">
             <BlogList blogs={blogs} title="All Blogs!!" handleDelete={handleDelete}/>
             <button onClick={handleChange}>Chane Name</button>
             <p>{name}</p>
        </div>
    )
}
 
export default Home;