const BlogList = (props) => {
    // we will get the properties from the parent component
    const blogs = props.blogs;

    return (
        <div className="blog-list">
        <h2>{props.title}</h2>
            {blogs.map((blog) => (
                <div className="blog-preview" key={blog.id}>
                    <h2>{blog.title}</h2>
                    <p>Written by {blog.author}</p>
                    <button onClick = {() => {props.handleDelete(blog.id)}}>delete blog</button>
                </div>
        ))}
        </div>
    )
    
}


export default BlogList;