import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '@/components/Header'
import { content } from '@/data/content';

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: {children: React.ReactNode, href: string}) => {
    return <a href={href}>{children}</a>;
  }
})

// Mock next/image
jest.mock('next/image', () => {
    return ({ src, alt }: {src: string, alt: string}) => {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt={alt} />;
    }
});


describe('Header Component', () => {
  it('renders logo and navigation items', () => {
    render(<Header />)
    expect(screen.getByText('ArtVentura')).toBeInTheDocument()
    expect(screen.getByText('Sobre nosotros')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
  })

  it('opens and closes mobile menu', () => {
    render(<Header />)
    const menuButton = screen.getByRole('button', { name: /toggle menu/i })
    
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('has social icons with correct links', () => {
    render(<Header />)
    const instagramLink = screen.getAllByRole('link', { name: /visit our instagram/i })[0];
    expect(instagramLink).toHaveAttribute('href', content.social.instagram)

    const spotifyLink = screen.getAllByRole('link', { name: /visit our spotify/i })[0];
    expect(spotifyLink).toHaveAttribute('href', content.social.spotify)
  })
})
