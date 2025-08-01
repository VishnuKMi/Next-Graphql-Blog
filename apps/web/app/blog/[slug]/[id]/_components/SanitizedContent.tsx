'use client'

import DOMPurify from 'isomorphic-dompurify'

type Props = {
  content: string
  className?: string
}
const SanitizedContent = (props: Props) => {

  const cleanHtml = DOMPurify.sanitize(props.content)

  return (
    <div dangerouslySetInnerHTML={{ __html: cleanHtml }} className={props.className} />
  )
}

export default SanitizedContent