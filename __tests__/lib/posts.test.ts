import { getAllPosts, getPostBySlug, getPostsByCategory, getFeaturedPost, getPaginatedPosts, extractHeadings } from '@/lib/posts'

describe('getAllPosts', () => {
  it('retorna un array de posts', () => {
    const posts = getAllPosts()
    expect(Array.isArray(posts)).toBe(true)
  })

  it('cada post tiene las propiedades requeridas', () => {
    const posts = getAllPosts()
    if (posts.length === 0) return
    const post = posts[0]
    expect(post).toHaveProperty('title')
    expect(post).toHaveProperty('description')
    expect(post).toHaveProperty('date')
    expect(post).toHaveProperty('category')
    expect(post).toHaveProperty('tags')
    expect(post).toHaveProperty('readTime')
    expect(post).toHaveProperty('featured')
    expect(post).toHaveProperty('slug')
    expect(post).toHaveProperty('image')
  })

  it('ordena los posts por fecha descendente', () => {
    const posts = getAllPosts()
    if (posts.length < 2) return
    const dates = posts.map(p => new Date(p.date).getTime())
    for (let i = 0; i < dates.length - 1; i++) {
      expect(dates[i]).toBeGreaterThanOrEqual(dates[i + 1])
    }
  })
})

describe('getPostBySlug', () => {
  it('retorna el post con su contenido MDX', () => {
    const post = getPostBySlug('test-post')
    expect(post.title).toBe('Post de prueba')
    expect(post.slug).toBe('test-post')
    expect(post.content).toContain('Introducción')
  })

  it('lanza error si el slug no existe', () => {
    expect(() => getPostBySlug('slug-inexistente')).toThrow()
  })
})

describe('getPostsByCategory', () => {
  it('retorna solo posts de la categoría pedida', () => {
    const posts = getPostsByCategory('ia')
    posts.forEach(p => expect(p.category).toBe('ia'))
  })

  it('retorna array vacío para categoría inexistente', () => {
    const posts = getPostsByCategory('categoria-inexistente')
    expect(posts).toHaveLength(0)
  })
})

describe('getFeaturedPost', () => {
  it('retorna el post con featured: true más reciente', () => {
    const post = getFeaturedPost()
    if (post) {
      expect(post.featured).toBe(true)
    }
  })
})

describe('getPaginatedPosts', () => {
  it('retorna la cantidad correcta de posts por página', () => {
    const { posts } = getPaginatedPosts(1, 9)
    expect(posts.length).toBeLessThanOrEqual(9)
  })

  it('calcula correctamente el totalPages', () => {
    const all = getAllPosts()
    const { totalPages } = getPaginatedPosts(1, 9)
    expect(totalPages).toBe(Math.ceil(all.length / 9))
  })

  it('retorna total correcto', () => {
    const all = getAllPosts()
    const { total } = getPaginatedPosts(1, 9)
    expect(total).toBe(all.length)
  })
})

describe('extractHeadings', () => {
  it('extrae headings H2 y H3 del contenido MDX', () => {
    const content = `## Primera sección\n\nContenido aquí.\n\n### Subsección\n\nMás contenido.\n\n## Segunda sección\n\nFin.`
    const headings = extractHeadings(content)
    expect(headings).toHaveLength(3)
    expect(headings[0]).toMatchObject({ text: 'Primera sección', level: 2 })
    expect(headings[1]).toMatchObject({ text: 'Subsección', level: 3 })
    expect(headings[2]).toMatchObject({ text: 'Segunda sección', level: 2 })
  })

  it('genera IDs a partir del texto del heading', () => {
    const content = `## Hola Mundo\n\nContenido.`
    const headings = extractHeadings(content)
    expect(headings[0].id).toBe('hola-mundo')
  })

  it('retorna array vacío si no hay headings', () => {
    const headings = extractHeadings('Solo párrafos, sin headings.')
    expect(headings).toHaveLength(0)
  })
})
