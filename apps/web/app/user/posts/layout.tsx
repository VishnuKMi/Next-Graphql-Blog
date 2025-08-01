// Created for parallel intercepting routes.

import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  modal: ReactNode;
}

const PostsLayout = ({ children, modal }: Props) => {
  return (
    <>
      {children}
      {modal}
    </>
  );
};

export default PostsLayout;
