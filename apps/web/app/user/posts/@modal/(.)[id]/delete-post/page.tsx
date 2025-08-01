// Intercepting page
"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { deletePost } from "@/lib/actions/postActions";
import { use } from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const InterceptorDeletePostPage = (props: Props) => {
  const params = use(props.params);
  const postId = parseInt(params.id);

  return (
    <AlertDialog open>
      {" "}
      {/* set 'true' by default because this gets automatically mounted to layout */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete This Post!</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your post
            and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <a href={"/user/posts"}>Cancel</a>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant="destructive" onClick={() => deletePost(postId)}>
              <a href="/user/posts">Delete</a>
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default InterceptorDeletePostPage;

// "use client";

// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog";
// import { Button } from "@/components/ui/button";
// import { deletePost } from "@/lib/actions/postActions";
// import { useRouter } from "next/navigation";
// import { use, useTransition } from "react";

// type Props = {
//   params: Promise<{
//     id: string;
//   }>;
// };

// export default function InterceptorDeletePostPage(props: Props) {
//   console.log("🔴 INTERCEPTED MODAL RENDERED"); // Debug log
//   const params = use(props.params);
//   const router = useRouter();
//   const postId = parseInt(params.id);
//   const [isPending, startTransition] = useTransition();

//   const handleCancel = () => {
//     router.back(); // Use router.back() instead of href
//   };

//   const handleDelete = () => {
//     startTransition(async () => {
//       try {
//         await deletePost(postId);
//         router.push("/user/posts"); // Navigate after successful delete
//       } catch (error) {
//         console.error("Delete failed:", error);
//         // Handle error appropriately
//       }
//     });
//   };

//   return (
//     <AlertDialog open={true}>
//       {" "}
//       {/* Always open since this component only renders when route is active */}
//       <AlertDialogContent>
//         <AlertDialogHeader>
//           <AlertDialogTitle>Delete This Post!</AlertDialogTitle>
//           <AlertDialogDescription>
//             This action cannot be undone. This will permanently delete your post
//             and remove its data from our servers.
//           </AlertDialogDescription>
//         </AlertDialogHeader>

//         <AlertDialogFooter>
//           <AlertDialogCancel onClick={handleCancel} disabled={isPending}>
//             Cancel
//           </AlertDialogCancel>
//           <AlertDialogAction asChild>
//             <Button
//               variant="destructive"
//               onClick={handleDelete}
//               disabled={isPending}
//             >
//               {isPending ? "Deleting..." : "Delete"}
//             </Button>
//           </AlertDialogAction>
//         </AlertDialogFooter>
//       </AlertDialogContent>
//     </AlertDialog>
//   );
// }
