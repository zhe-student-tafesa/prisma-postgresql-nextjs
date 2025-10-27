import { createPost } from '@/actions/actions'
import React from 'react'

import styles from "./create-post.module.css"

const CreatePostPage = () => {
  return (
    <main>
        <h1 className={styles.header}>Create Post</h1>
        <form action={createPost} className={styles.formContainer}>
            <input type="text"  name='title' placeholder='Title'/>
            <textarea   name='content' placeholder='Content' rows={5}/>
            <input type="text"  name='authorId' />
            <button>Create Post</button>
        </form>
    </main>
  )
}

export default CreatePostPage 