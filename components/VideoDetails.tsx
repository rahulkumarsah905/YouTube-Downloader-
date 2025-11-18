
import React from 'react';
import { VideoMetadata } from '../types';
import { ViewsIcon, LikesIcon, CommentsIcon } from './icons';

interface VideoDetailsProps {
  metadata: VideoMetadata;
}

const formatNumber = (numStr: string): string => {
  const num = parseInt(numStr, 10);
  if (isNaN(num)) return "N/A";
  return num.toLocaleString();
};

const formatDuration = (iso: string): string => {
  const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
  const matches = iso.match(regex);

  if (!matches) return '0:00';

  const hours = matches[1] ? parseInt(matches[1], 10) : 0;
  const minutes = matches[2] ? parseInt(matches[2], 10) : 0;
  const seconds = matches[3] ? parseInt(matches[3], 10) : 0;

  const paddedSeconds = seconds.toString().padStart(2, '0');
  const paddedMinutes = minutes.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`;
  }
  return `${minutes}:${paddedSeconds}`;
};

const formatDate = (dateStr: string): string => {
    try {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch {
        return dateStr;
    }
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-lg">
        <div className="text-red-400">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="font-bold text-lg text-white">{value}</p>
        </div>
    </div>
);


const VideoDetails: React.FC<VideoDetailsProps> = ({ metadata }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden animate-fade-in">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2 text-white">{metadata.title}</h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-400 text-sm mb-4">
            <span>By <strong className="text-gray-300">{metadata.channelTitle}</strong></span>
            <span className="hidden sm:inline">|</span>
            <span>Published on {formatDate(metadata.publishedAt)}</span>
            <span className="hidden sm:inline">|</span>
            <span>Duration: {formatDuration(metadata.duration)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        <div className="lg:col-span-1">
          <img src={metadata.thumbnailUrl} alt="Video thumbnail" className="rounded-lg w-full object-cover shadow-md" />
           <a
            href={metadata.thumbnailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block w-full text-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            Download Thumbnail
          </a>
        </div>

        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard icon={<ViewsIcon />} label="Views" value={formatNumber(metadata.viewCount)} />
                <StatCard icon={<LikesIcon />} label="Likes" value={formatNumber(metadata.likeCount)} />
                <StatCard icon={<CommentsIcon />} label="Comments" value={formatNumber(metadata.commentCount)} />
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2 text-white">Description</h3>
              <pre className="bg-gray-900/70 p-4 rounded-lg text-gray-300 whitespace-pre-wrap font-sans text-sm max-h-60 overflow-y-auto">{metadata.description || 'No description provided.'}</pre>
            </div>

            {metadata.tags && metadata.tags.length > 0 && (
                <div>
                <h3 className="font-semibold text-lg mb-2 text-white">Tags</h3>
                <div className="flex flex-wrap gap-2">
                    {metadata.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-700 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full">
                        #{tag}
                    </span>
                    ))}
                </div>
                </div>
            )}
             <div>
                <h3 className="font-semibold text-lg mb-2 text-white">Video ID</h3>
                <p className="bg-gray-900/70 p-2 rounded text-gray-400 font-mono text-sm">{metadata.videoId}</p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDetails;
