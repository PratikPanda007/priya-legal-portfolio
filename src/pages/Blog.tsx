
import { useBlog } from "@/contexts/BlogContext";
import { Link } from "react-router-dom";
import { Calendar, User, Tag } from "lucide-react";
import Navigation from "@/components/Navigation";

const Blog = () => {
  const { posts } = useBlog();
  const publishedPosts = posts.filter(post => post.status === 'published');

  const stripHtml = (html: string) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              Legal Insights & Commentary
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Stay updated with the latest developments in corporate law, regulatory changes, and legal best practices.
            </p>
          </div>

          <div className="space-y-8">
            {publishedPosts.map((post) => (
              <article key={post.id} className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-4 hover:text-blue-900 transition-colors">
                  <Link to={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                <p className="text-slate-600 mb-4 leading-relaxed">
                  {stripHtml(post.excerpt)}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag size={16} className="text-slate-400" />
                    <div className="flex gap-2 flex-wrap">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-sm text-blue-900 bg-blue-50 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="text-blue-900 font-medium hover:text-blue-800 transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
