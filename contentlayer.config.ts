import { type ComputedFields, defineDocumentType, makeSource } from 'contentlayer/source-files'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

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
  description: '', // TODO: Add a cool description
  contentType: 'mdx',
  computedFields,
  filePathPattern: './pages/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the post',
      required: true
    },
    description: {
      type: 'string',
      description: 'The description of the post',
      required: true
    },
    date: {
      type: 'date',
      description: 'The date of the post',
      required: true
    }
  }
}))

export const Post = defineDocumentType(() => ({
  name: 'Post',
  description: '', // TODO: Add a cool description
  contentType: 'mdx',
  computedFields,
  filePathPattern: './posts/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the post',
      required: true
    },
    description: {
      type: 'string',
      description: 'The description of the post',
      required: true
    },
    date: {
      type: 'date',
      description: 'The date of the post',
      required: true
    }
  }
}))

export const Project = defineDocumentType(() => ({
  name: 'Project',
  description: '', // TODO: Add a cool description
  contentType: 'mdx',
  computedFields,
  filePathPattern: './projects/**/*.mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the post',
      required: true
    },
    date: {
      type: 'date',
      description: 'The date of the post',
      required: true
    },
    published: {
      type: 'boolean',
      description: 'The status of the project'
    },
    description: {
      type: 'string',
      required: true
    },
    url: {
      type: 'string'
    },
    repository: {
      type: 'string'
    }
  }
}))

export default makeSource({
  documentTypes: [Page, Post, Project],
  contentDirPath: './src/contents',
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: 'github-dark',
          onVisitLine(node: { children: string | any[] }) {
            if (node.children.length === 0) node.children = [{ type: 'text', value: '' }]
          },
          onVisitHighlightedLine(node: { properties: { className: string[] } }) {
            node.properties.className.push('line--highlighted')
          },
          onVisitHighlightedWord(node: { properties: { className: string[] } }) {
            node.properties.className = ['word--highlighted']
          }
        }
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: { className: ['subheading-anchor'], ariaLabel: 'Link to section' }
        }
      ]
    ]
  }
})
