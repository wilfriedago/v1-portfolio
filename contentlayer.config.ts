import { type ComputedFields, defineDocumentType, makeSource } from 'contentlayer/source-files'
// import rehypeAutolinkHeadings from 'rehype-autolink-headings'
// import rehypeHighlight from 'rehype-highlight'
// import rehypePrettyCode from 'rehype-pretty-code'
// import rehypeSlug from 'rehype-slug'
// import remarkGfm from 'remark-gfm'

const computedFields: ComputedFields = {
  path: {
    type: 'string',
    resolve: doc => `/${doc._raw.flattenedPath}`
  },
  slug: {
    type: 'string',
    resolve: doc => doc._raw.flattenedPath.split('/').slice(1).join('/')
  }
}

export const Page = defineDocumentType(() => ({
  name: 'Page',
  description: 'A content type representing a page.',
  contentType: 'mdx',
  computedFields,
  filePathPattern: 'pages/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the page',
      required: true
    },
    description: {
      type: 'string',
      description: 'The description of the page'
    }
  }
}))

export const Post = defineDocumentType(() => ({
  name: 'Post',
  description: 'A content type representing a blog post.',
  contentType: 'mdx',
  computedFields,
  filePathPattern: 'posts/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the post',
      required: true
    },
    description: {
      type: 'string',
      description: 'The description of the post'
    },
    date: {
      type: 'date',
      description: 'The date of the post',
      required: true
    },
    published: {
      type: 'boolean',
      default: true,
      description: 'Indicates whether the post is published or not'
    },
    image: {
      type: 'string',
      required: true,
      description: 'The image associated with the post'
    },
    authors: {
      type: 'list',
      required: true,
      description: 'The authors of the post',
      of: { type: 'string' }
    },
    tags: {
      type: 'list',
      required: true,
      description: 'Tags associated with the post',
      of: { type: 'string' }
    }
  }
}))

export const Project = defineDocumentType(() => ({
  name: 'Project',
  description: 'A content type representing a project.',
  contentType: 'mdx',
  computedFields,
  filePathPattern: 'projects/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the project',
      required: true
    },
    date: {
      type: 'date',
      description: 'The date of the project',
      required: true
    },
    published: {
      type: 'boolean',
      description: 'Indicates whether the project is published or not'
    },
    description: {
      type: 'string',
      description: 'A description of the project'
    },
    url: {
      type: 'string',
      description: 'The URL associated with the project'
    },
    repository: {
      type: 'string',
      description: 'The repository URL of the project'
    }
  }
}))

export default makeSource({
  documentTypes: [Page, Post, Project],
  contentDirPath: './src/contents',
  mdx: {
    // remarkPlugins: [remarkGfm],
    // rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings, rehypePrettyCode, rehypeHighlight()]
  }
})
