
import Blogs from "./components/Blogs";
import Counter from "./components/Counter";
import States from "./components/States";

function App() {
  const blogs=[
        {title:"My blog",content:"This is my first blog"},
        {title:"My second blog",content:"This is my second blog"},
        {title:"My third blog",content:"This is my third blog"},
        {title:"My fourth blog",content:"This is my fourth blog"}
    ]
  
  return (
    // fragment <></>
    <> 
      <Counter />
      {blogs.map((blog)=><Blogs title={blog.title} content={blog.content}/>)}
      <h1>hello world</h1>
      <States></States>
      
    </>
  );
}

export default App;
