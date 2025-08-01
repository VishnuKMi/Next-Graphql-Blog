'use server'

import { print } from 'graphql'
import { authFetchGraphQL, fetchGraphQL } from '../fetchGraphQL'
import {
  CREATE_POST_MUTATION,
  DELETE_POST_MUTATION,
  GET_POST_BY_ID,
  GET_POSTS,
  GET_USER_POSTS,
  UPDATE_POST_MUTATION
} from '../gqlQueries'
import { transformTakeSkip } from '../helper'
import { Post } from '../types/modelTypes'
import { PostFormState } from '../types/formState'
import { PostFormSchema } from '../zodSchema/postFormSchema'
import { uploadThumbnail } from '../upload'

export const fetchPosts = async ({
  page,
  pageSize
}: {
  page?: number
  pageSize?: number
}) => {
  const { skip, take } = transformTakeSkip({ page, pageSize })
  const data = await fetchGraphQL(print(GET_POSTS), { skip, take })

  return { posts: data.posts as Post[], totalPosts: data.postCount }
}

export const fetchPostById = async (id: number) => {
  const data = await fetchGraphQL(print(GET_POST_BY_ID), { id })

  return data.getPostById as Post
}

export const fetchUserPosts = async ({
  page,
  pageSize
}: {
  page?: number
  pageSize: number
}) => {
  const { take, skip } = transformTakeSkip({ page, pageSize })
  const data = await authFetchGraphQL(print(GET_USER_POSTS), { take, skip })

  return {
    posts: data.getUserPosts as Post[],
    totalPosts: data.userPostCount as number
  }
}

export async function saveNewPost (
  state: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const validatedFields = PostFormSchema.safeParse(
    Object.fromEntries(formData.entries())
  )

  if (!validatedFields.success)
    return {
      data: Object.fromEntries(formData.entries()),
      errors: validatedFields.error.flatten().fieldErrors
    }

  // Todo: Upload Thumbnail to Supabase
  let thumbnailUrl = ''
  if (validatedFields.data.thumbnail) {
    thumbnailUrl = await uploadThumbnail(validatedFields.data.thumbnail)
  }

  const { postId, ...postData } = validatedFields.data

  const data = await authFetchGraphQL(print(CREATE_POST_MUTATION), {
    input: {
      ...postData,
      thumbnail: thumbnailUrl
    }
  })

  if (data) return { message: 'Success! New Post Added', ok: true }

  return {
    message: 'Oops, Something Went Wrong',
    data: Object.fromEntries(formData.entries())
  }
}

export async function updatePost (
  state: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const validatedFields = PostFormSchema.safeParse(
    Object.fromEntries(formData.entries())
  )

  if (!validatedFields.success)
    return {
      data: Object.fromEntries(formData.entries()),
      errors: validatedFields.error.flatten().fieldErrors
    }

  // Todo: Check if thumbnail has been changed
  const { thumbnail, ...inputs } = validatedFields.data

  let thumbnailUrl = ''
  if (thumbnail) {
    thumbnailUrl = await uploadThumbnail(thumbnail)
  }

  const data = await authFetchGraphQL(print(UPDATE_POST_MUTATION), {
    input: {
      ...inputs,
      ...(thumbnail && { thumbnail: thumbnailUrl })
    }
  })

  if (data) return { message: 'Success! Post Updated', ok: true }

  return {
    message: 'Oops, Something Went Wrong',
    data: Object.fromEntries(formData.entries())
  }
}

export async function deletePost (postId: number) {
  const data = await authFetchGraphQL(print(DELETE_POST_MUTATION), { postId })

  return data.deletePost
}
