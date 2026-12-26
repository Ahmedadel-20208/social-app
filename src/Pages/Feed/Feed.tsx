import Allposts from "../../Components/Allposts/Allposts";
import CreatePost from "../../Components/CreatePost/CreatePost";

export default function Feed() {
  return (
    <>
    
    <div className="container">
      <div className="grid md:grid-cols-12 gap-3">
        <div className="col-span-3">

        </div>
        <div className="col-span-6">
          <CreatePost />
          <Allposts />


        </div>
        <div className="col-span-3">

        </div>
      </div>
    </div>
      
    </>
  )
}
