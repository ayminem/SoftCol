import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const blogPosts = [
  {
    image: 'https://picsum.photos/800/600?random=1',
    category: 'Branding',
    title: 'How a Premium Domain Can 10x Your Brand',
    excerpt: 'Discover the hidden psychological triggers behind memorable domain names and how they influence customer trust.'
  },
  {
    image: 'https://picsum.photos/800/600?random=2',
    category: 'SEO',
    title: 'The SEO Advantage of Short, Keyword-Rich Domains',
    excerpt: 'We dive deep into how search engines perceive domain names and how you can leverage this for top rankings.'
  },
  {
    image: 'https://picsum.photos/800/600?random=3',
    category: 'Investment',
    title: 'Digital Real Estate: Why Domains Are the Hot New Asset Class',
    excerpt: 'Learn why savvy investors are diversifying their portfolios with high-value domain names and the trends to watch.'
  },
];

const BlogCard: React.FC<{ post: typeof blogPosts[0], index: number }> = ({ post, index }) => {
    const [ref, isVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  
    return (
        <div ref={ref} 
            className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
            style={{ transitionDelay: `${index * 150}ms` }}>
            <div className="bg-gray-800 rounded-2xl overflow-hidden group border border-gray-700 hover:border-cyan-500/50 transform hover:-translate-y-2 transition-all duration-300">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-6">
                    <p className="text-sm text-cyan-400 mb-2">{post.category}</p>
                    <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                    <p className="text-gray-400 mb-4">{post.excerpt}</p>
                    <a href="#" className="font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                        Read More &rarr;
                    </a>
                </div>
            </div>
        </div>
    );
};


const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">From Our Blog</h2>
          <p className="text-gray-400 mt-2">Insights on branding, investment, and the future of the web.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.title} post={post} index={index}/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
