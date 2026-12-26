import { Button, Dropdown, Label } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Ellipsis, SquarePen, Trash } from "lucide-react";
import { deletePost } from "../../services/Post.service";
import { useContext } from "react";
import { TokenContext } from "../../context/TokenContext";
import axios from "axios";
import toast from "react-hot-toast";


export default function PostDropDown({postId}:{postId:string}) {

  const query = useQueryClient();
  const{userToken} = useContext(TokenContext);


  const{mutate} = useMutation({
    mutationKey:['deletePost'],
    mutationFn:()=> deletePost(userToken! , postId),
    onSuccess:(response)=>{
      toast.success(response.message)
      query.invalidateQueries({queryKey:['usePosts']})
      query.invalidateQueries({queryKey:['postList']})
    },
    onError:(err)=>{
      if(axios.isAxiosError(err))
        toast.error(err.response?.data.message)
    }
  })


  return (
    <>
       <Dropdown>
      <Button aria-label="Menu" variant="secondary">
        <Ellipsis strokeWidth={1} />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
          <Dropdown.Item id="edit-file" textValue="Edit file">
            <Label className="text-blue-700 flex item-center gap-x-2 "><SquarePen size={18} strokeWidth={1} /><span>Edit Post</span></Label>
          </Dropdown.Item>
          <Dropdown.Item onClick={()=>mutate()} id="delete-file" textValue="Delete file" variant="danger">
            <Label className="flex item-center gap-x-2 "><Trash size={18} strokeWidth={1} /><span>Delete Post</span></Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
    </>
  )
}
