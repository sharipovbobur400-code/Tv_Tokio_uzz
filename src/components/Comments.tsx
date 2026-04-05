import { useState, FormEvent } from "react";
import { Send, User, Star } from "lucide-react";

interface Comment {
  id: string;
  user: string;
  text: string;
  date: string;
  rating: number;
}

export default function Comments({ animeId }: { animeId: string }) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      user: "AnimeFan99",
      text: "Bu anime juda ajoyib! Grafikasi va syujeti meni hayratda qoldirdi.",
      date: "2024-03-20",
      rating: 5
    },
    {
      id: "2",
      user: "Uzumaki_Uz",
      text: "Menga juda yoqdi, lekin oxiri biroz tushunarsiz bo'ldi.",
      date: "2024-03-21",
      rating: 4
    }
  ]);

  const [newComment, setNewComment] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      user: "Mehmon",
      text: newComment,
      date: new Date().toISOString().split('T')[0],
      rating: rating
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  return (
    <div className="mt-12 bg-[#141414] rounded-2xl p-6 md:p-8 border border-white/5">
      <h3 className="text-2xl font-bold text-white mb-8">Fikrlar va Sharhlar</h3>

      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
            M
          </div>
          <div>
            <p className="text-white font-medium text-sm">Sizning sharhingiz</p>
            <div className="flex items-center gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className={`transition-colors ${s <= rating ? "text-yellow-400" : "text-gray-600"}`}
                >
                  <Star className={`w-4 h-4 ${s <= rating ? "fill-current" : ""}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Fikringizni qoldiring..."
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:border-purple-500 focus:ring-0 transition-all min-h-[120px] resize-none"
          />
          <button
            type="submit"
            className="absolute bottom-4 right-4 bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-lg transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-8">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400">
                <User className="w-5 h-5" />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-white font-bold text-sm">{comment.user}</h4>
                <span className="text-gray-500 text-xs">{comment.date}</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3 h-3 ${s <= comment.rating ? "text-yellow-400 fill-current" : "text-gray-600"}`}
                  />
                ))}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {comment.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
