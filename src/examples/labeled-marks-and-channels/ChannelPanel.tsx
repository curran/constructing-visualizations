import type { Channel } from './channelConfig';
import { channelMarks } from './channelMarks';

export function ChannelPanel({ channel }: { channel: Channel }) {
  return (
    <figure className="border border-gray-400 rounded p-3 flex flex-col">
      <figcaption>{channel}</figcaption>
      <svg
        viewBox={channel === 'Y position' ? '0 0 400 164' : '0 0 400 76'}
        className="w-full flex-1 min-h-0"
        role="img"
        aria-label={channel}
      >
        {channel === 'X position' && <path d="M16,62H352" stroke="#333" />}
        {channel === 'Y position' && <path d="M176,12V156" stroke="#333" />}
        <g>
          {channelMarks(channel).map((mark, i) => <path key={i} {...mark} />)}
        </g>
      </svg>
    </figure>
  );
}
