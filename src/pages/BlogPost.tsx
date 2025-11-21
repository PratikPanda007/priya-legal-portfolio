
import { useParams, Navigate } from "react-router-dom";
import { useBlog } from "@/contexts/BlogContext";
import { Calendar, User, Tag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getPostBySlug } = useBlog();
  
  if (!slug) {
    return <Navigate to="/blog" replace />;
  }

  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-white pt-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-slate-800 mb-4">Post Not Found</h1>
              <p className="text-slate-600 mb-8">The blog post you're looking for doesn't exist.</p>
              <Link 
                to="/blog" 
                className="text-blue-900 font-medium hover:text-blue-800 transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-blue-900 font-medium hover:text-blue-800 transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <article>
            <header className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center gap-6 text-slate-500 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={18} />
                  <span>{post.author}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-8">
                <Tag size={16} className="text-slate-400" />
                <div className="flex gap-2 flex-wrap">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-sm text-blue-900 bg-blue-50 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </header>

            <div 
              className="prose prose-lg max-w-none text-slate-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </div>
    </>
  );
};

export default BlogPost;
