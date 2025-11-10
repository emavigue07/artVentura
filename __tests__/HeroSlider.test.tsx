import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { HeroSlider } from '@/components/HeroSlider'
import { SliderSlide } from '@/types'

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: {children: React.ReactNode, href: string}) => {
    return <a href={href}>{children}</a>;
  }
})

describe('HeroSlider Component', () => {
  const mockSlides: SliderSlide[] = [
    {
      id: 1,
      title: 'Slide 1',
      subtitle: 'Subtitle 1',
      image: '/img1.jpg',
      cta: { text: 'Learn More', href: '/about' },
    },
    {
      id: 2,
      title: 'Slide 2',
      subtitle: 'Subtitle 2',
      image: '/img2.jpg',
      cta: { text: 'Explore', href: '/explore' },
    },
  ]

  it('renders the first slide initially', () => {
    render(<HeroSlider slides={mockSlides} />)
    expect(screen.getByText('Slide 1')).toBeInTheDocument()
    // The second slide is in the DOM but not visible
    const slide2Container = screen.getByText('Slide 2').closest('div.absolute');
    expect(slide2Container).toHaveClass('opacity-0');
  })

  it('navigates to next slide with arrow button', async () => {
    render(<HeroSlider slides={mockSlides} />)
    
    const nextButton = screen.getByLabelText('Next slide')
    fireEvent.click(nextButton)
    
    // After clicking next, Slide 1 should become hidden and Slide 2 should become visible
    await waitFor(() => {
      const slide1Container = screen.getByText('Slide 1').closest('div.absolute');
      const slide2Container = screen.getByText('Slide 2').closest('div.absolute');
      expect(slide1Container).toHaveClass('opacity-0');
      expect(slide2Container).toHaveClass('opacity-100');
    })
  })

  it('has accessible dot indicators', () => {
    render(<HeroSlider slides={mockSlides} />)
    
    const dots = screen.getAllByRole('button', { name: /Go to slide/i })
    expect(dots).toHaveLength(mockSlides.length)
    expect(dots[0]).toHaveAttribute('aria-current', 'true')
  })

  it('changes slide when a dot is clicked', async () => {
    render(<HeroSlider slides={mockSlides} />)
    
    const slide2Dot = screen.getByRole('button', { name: 'Go to slide 2' })
    fireEvent.click(slide2Dot)

    await waitFor(() => {
      const slide2Container = screen.getByText('Slide 2').closest('div.absolute');
      expect(slide2Container).toHaveClass('opacity-100');
      expect(slide2Dot).toHaveAttribute('aria-current', 'true')
    })
  })
})
