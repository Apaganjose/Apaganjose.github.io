import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Users, Zap, Search, Home, Compass, Inbox, User, Settings, Plus, X, Check, Calendar, DollarSign, TrendingUp } from 'lucide-react';

interface Artwork {
  id: number;
  title: string;
  emoji: string;
  likes: number;
}

interface Concert {
  id: number;
  title: string;
  date: string;
  venue: string;
  time: string;
  genre: string;
  attendees: number;
  ticketsSold: number;
  ticketsAvailable: number;
  ticketPrice: number;
}

interface Ticket {
  id: number;
  concertId: number;
  quantity: number;
  totalPrice: number;
  concertTitle: string;
  artistName: string;
}

interface Artist {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  followers: number;
  supporterCount: number;
  monthlyFunding: string;
  latestWork: string;
  communityVibe: string;
  status: string;
  artwork: Artwork[];
  concerts?: Concert[];
  tokensEarned: number;
  revenue: number;
}

interface Collaboration {
  id: number;
  title: string;
  description: string;
  creator: string;
  rolesNeeded: string[];
  timeline: string;
  revenueShare: string;
}

interface UserProfile {
  name: string;
  handle: string;
  followers: number;
  following: number;
  bio: string;
  avatar: string;
  communityTokens: number;
  tokenBalance: number;
  walletAddress: string;
}

export default function CreativeNest(): React.ReactElement {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [selectedCollab, setSelectedCollab] = useState<Collaboration | null>(null);
  const [supportingArtist, setSupportingArtist] = useState<number | null>(null);
  const [myTickets, setMyTickets] = useState<Ticket[]>([]);
  const [selectedConcert, setSelectedConcert] = useState<Concert | null>(null);
  const [ticketQuantity, setTicketQuantity] = useState<number>(1);
  const [tokenStakeAmount, setTokenStakeAmount] = useState<number>(0);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'You',
    handle: '@youareartist',
    followers: 342,
    following: 89,
    bio: 'Digital artist exploring the intersection of code & creativity',
    avatar: '🎨',
    communityTokens: 450,
    tokenBalance: 450,
    walletAddress: '0x7E5F4552091A69125...d5'
  });

  const artists: Artist[] = [
    {
      id: 1,
      name: 'Luna',
      handle: '@luna.creates',
      avatar: '🌙',
      bio: 'Generative art & storytelling',
      followers: 1240,
      supporterCount: 34,
      monthlyFunding: '$2,400',
      latestWork: 'Ethereal Landscapes Series',
      communityVibe: 'Supportive & collaborative',
      status: 'Accepting collabs',
      artwork: [
        { id: 1, title: 'Cosmic Dreams', emoji: '✨', likes: 234 },
        { id: 2, title: 'Digital Aurora', emoji: '🌌', likes: 189 },
        { id: 3, title: 'Ethereal Flow', emoji: '💫', likes: 256 }
      ],
      concerts: [],
      tokensEarned: 1200,
      revenue: 28800
    },
    {
      id: 2,
      name: 'Kai',
      handle: '@kai.music',
      avatar: '🎵',
      bio: 'Experimental music producer',
      followers: 856,
      supporterCount: 18,
      monthlyFunding: '$1,200',
      latestWork: 'Ambient Synthesis Project',
      communityVibe: 'Deep, introspective',
      status: 'In studio mode',
      artwork: [
        { id: 1, title: 'Nocturne #3', emoji: '🎼', likes: 167 },
        { id: 2, title: 'Synth Meditation', emoji: '🎹', likes: 142 },
        { id: 3, title: 'Reverb Studies', emoji: '🔊', likes: 198 }
      ],
      concerts: [
        { id: 1, title: 'Ambient Nights Vol. 3', date: 'Dec 15, 2024', venue: 'The Atrium', time: '8:00 PM', genre: 'Ambient', attendees: 156, ticketsSold: 156, ticketsAvailable: 250, ticketPrice: 25 },
        { id: 2, title: 'Experimental Sounds Showcase', date: 'Jan 22, 2025', venue: 'Underground Studio', time: '9:30 PM', genre: 'Experimental', attendees: 89, ticketsSold: 89, ticketsAvailable: 200, ticketPrice: 30 }
      ],
      tokensEarned: 2850,
      revenue: 54600
    },
    {
      id: 3,
      name: 'Alex',
      handle: '@alex.code.art',
      avatar: '⚡',
      bio: 'Creative coding & interactive installations',
      followers: 2100,
      supporterCount: 52,
      monthlyFunding: '$3,800',
      latestWork: 'Real-time Collaboration Tool',
      communityVibe: 'Experimental & welcoming',
      status: 'Open for collabs',
      artwork: [
        { id: 1, title: 'Algorithm Visualizer', emoji: '🔮', likes: 412 },
        { id: 2, title: 'Interactive Canvas', emoji: '🎨', likes: 389 },
        { id: 3, title: 'Neural Net Dreams', emoji: '🧠', likes: 467 }
      ],
      concerts: [
        { id: 1, title: 'Code & Sound Installation', date: 'Dec 28, 2024', venue: 'Digital Gallery NYC', time: '10:00 AM', genre: 'Interactive', attendees: 342, ticketsSold: 342, ticketsAvailable: 500, ticketPrice: 35 }
      ],
      tokensEarned: 5200,
      revenue: 95000
    },
    {
      id: 4,
      name: 'Zara',
      handle: '@zara.writes',
      avatar: '✍️',
      bio: 'Poet & narrative designer',
      followers: 645,
      supporterCount: 22,
      monthlyFunding: '$1,650',
      latestWork: 'Interactive Poetry Game',
      communityVibe: 'Vulnerable & authentic',
      status: 'Mentoring new writers',
      artwork: [
        { id: 1, title: 'Silence Series', emoji: '📖', likes: 156 },
        { id: 2, title: 'Echoes', emoji: '💭', likes: 201 },
        { id: 3, title: 'Untold Stories', emoji: '🖋️', likes: 178 }
      ],
      concerts: [
        { id: 1, title: 'Poetry Night: Voices Unheard', date: 'Jan 10, 2025', venue: 'The Bookhouse', time: '7:00 PM', genre: 'Spoken Word', attendees: 124, ticketsSold: 124, ticketsAvailable: 150, ticketPrice: 20 }
      ],
      tokensEarned: 1650,
      revenue: 39600
    }
  ];

  const collaborations: Collaboration[] = [
    {
      id: 1,
      title: 'Generative Audio-Visual Experience',
      description: 'Looking for musicians and visual artists to co-create an immersive installation',
      creator: 'Alex',
      rolesNeeded: ['Musician', 'Visual Artist', 'Sound Designer'],
      timeline: '8 weeks',
      revenueShare: '50-50 split'
    },
    {
      id: 2,
      title: 'Poetry x Animation Zine',
      description: 'Collaborative zine mixing animated poetry with visual narratives',
      creator: 'Zara',
      rolesNeeded: ['Animator', 'Poet', 'Designer'],
      timeline: '12 weeks',
      revenueShare: 'Equal split among participants'
    },
    {
      id: 3,
      title: 'Ambient Soundscape for Digital Garden',
      description: 'Create evolving ambient music for an interactive digital art experience',
      creator: 'Kai',
      rolesNeeded: ['Visual Artist', 'Composer'],
      timeline: '6 weeks',
      revenueShare: '40-60 split based on contribution'
    }
  ];

  const handleBuyTickets = (concert: Concert, artistName: string): void => {
    const totalPrice = concert.ticketPrice * ticketQuantity;
    const newTicket: Ticket = {
      id: Date.now(),
      concertId: concert.id,
      quantity: ticketQuantity,
      totalPrice: totalPrice,
      concertTitle: concert.title,
      artistName: artistName
    };
    setMyTickets([...myTickets, newTicket]);
    setSelectedConcert(null);
    setTicketQuantity(1);
  };

  const renderHome = (): React.ReactElement => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Welcome to CreativeNest</h1>
        <p className="text-lg opacity-90">Where artists find their tribe, collaborate fearlessly, and thrive together</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-blue-800"><strong>Community Update:</strong> 892 artists connected this week. 34 new collaborations formed. Your community tokens: <strong>{userProfile.communityTokens}</strong> 🌱</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="text-green-600" size={20} />
            <p className="text-sm text-gray-600">Total Community Revenue</p>
          </div>
          <p className="text-3xl font-bold text-green-600">$218,000</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="text-blue-600" size={20} />
            <p className="text-sm text-gray-600">Avg Artist Growth</p>
          </div>
          <p className="text-3xl font-bold text-blue-600">+42%</p>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Your Creative Circle</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {artists.slice(0, 2).map((artist: Artist) => (
            <div key={artist.id} className="bg-white rounded-lg p-5 border border-gray-200 hover:shadow-lg transition cursor-pointer" onClick={() => { setSelectedArtist(artist); setCurrentPage('artist-detail'); }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{artist.avatar}</div>
                  <div>
                    <h3 className="font-bold text-lg">{artist.name}</h3>
                    <p className="text-sm text-gray-600">{artist.handle}</p>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">{artist.status}</span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{artist.bio}</p>
              <div className="flex gap-4 text-xs text-gray-600">
                <span>{artist.followers} followers</span>
                <span>{artist.supporterCount} supporters</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">🎫 Upcoming Performances & Tickets</h2>
        <div className="space-y-3">
          {artists
            .filter((artist: Artist) => artist.concerts && artist.concerts.length > 0)
            .flatMap((artist: Artist) => 
              (artist.concerts || []).map((concert: Concert) => ({
                ...concert,
                artistName: artist.name,
                artistAvatar: artist.avatar,
                artistId: artist.id
              }))
            )
            .slice(0, 3)
            .map((concert: any) => (
              <div key={concert.id} className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border border-orange-200 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{concert.artistAvatar}</div>
                    <div>
                      <h3 className="font-bold">{concert.title}</h3>
                      <p className="text-sm text-gray-600">{concert.artistName}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">{concert.genre}</span>
                </div>
                <div className="flex gap-4 text-xs text-gray-600 ml-12 mb-2">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {concert.date} at {concert.time}</span>
                  <span>{concert.venue}</span>
                </div>
                <div className="flex items-center justify-between ml-12">
                  <div className="text-sm">
                    <span className="font-bold text-orange-600">${concert.ticketPrice}</span> per ticket
                    <span className="text-gray-600 ml-2">({concert.ticketsAvailable - concert.ticketsSold} left)</span>
                  </div>
                  <button onClick={() => { setSelectedConcert(concert); }} className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm font-medium hover:bg-red-600">Get Tickets</button>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Active Collaborations</h2>
        <div className="space-y-3">
          {collaborations.slice(0, 2).map((collab: Collaboration) => (
            <div key={collab.id} className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-lg transition cursor-pointer" onClick={() => { setSelectedCollab(collab); setCurrentPage('collab-detail'); }}>
              <h3 className="font-bold mb-1">{collab.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{collab.description}</p>
              <div className="flex gap-2 flex-wrap mb-2">
                {collab.rolesNeeded.map((role: string) => (
                  <span key={role} className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">{role}</span>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>by {collab.creator}</span>
                <span>{collab.timeline}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCalendar = (): React.ReactElement => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Events Calendar</h1>
      
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-6">All Upcoming Performances</h2>
        <div className="space-y-4">
          {artists
            .filter((artist: Artist) => artist.concerts && artist.concerts.length > 0)
            .flatMap((artist: Artist) => 
              (artist.concerts || []).map((concert: Concert) => ({
                ...concert,
                artistName: artist.name,
                artistAvatar: artist.avatar
              }))
            )
            .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .map((concert: any) => (
              <div key={concert.id} className="bg-gray-50 rounded-lg p-5 border border-gray-200 hover:bg-gray-100 transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{concert.artistAvatar}</div>
                    <div>
                      <h3 className="text-xl font-bold">{concert.title}</h3>
                      <p className="text-lg text-gray-600">{concert.artistName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-orange-600">${concert.ticketPrice}</div>
                    <div className="text-xs text-gray-600">per ticket</div>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar size={18} className="text-blue-600" />
                    <span>{concert.date} @ {concert.time}</span>
                  </div>
                  <div className="text-sm text-gray-700">📍 {concert.venue}</div>
                  <div className="text-sm text-gray-700">🎵 {concert.genre}</div>
                  <div className="text-sm font-medium">
                    <span className="text-orange-600">{concert.ticketsAvailable - concert.ticketsSold}</span>
                    <span className="text-gray-600"> tickets left</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelectedConcert(concert); }} className="flex-1 bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600">Buy Tickets</button>
                  <button className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-medium hover:bg-gray-300">Share</button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  const renderWeb3 = (): React.ReactElement => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Web3 Economics & Tokenomics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg p-6 text-white border border-purple-400">
          <p className="text-sm opacity-90 mb-2">Your Token Balance</p>
          <p className="text-4xl font-bold mb-4">{userProfile.tokenBalance} $NEST</p>
          <div className="text-sm opacity-80">
            <p>Wallet: {userProfile.walletAddress}</p>
            <p className="mt-2 opacity-70">$NEST tokens enable governance & exclusive access</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg p-6 text-white border border-green-400">
          <p className="text-sm opacity-90 mb-2">Staking Rewards</p>
          <p className="text-4xl font-bold mb-4">8.5% APY</p>
          <div className="text-sm opacity-80">
            <p>Stake tokens to earn platform rewards</p>
            <p className="mt-2 opacity-70">Help secure the network & govern the platform</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-4">Token Staking</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Stake</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                value={tokenStakeAmount} 
                onChange={(e) => setTokenStakeAmount(Number(e.target.value))}
                max={userProfile.tokenBalance}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter amount"
              />
              <button onClick={() => setTokenStakeAmount(userProfile.tokenBalance)} className="px-4 py-2 bg-gray-200 rounded-lg font-medium hover:bg-gray-300">Max</button>
            </div>
            <p className="text-xs text-gray-600 mt-2">Available: {userProfile.tokenBalance} $NEST</p>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <p className="text-sm mb-2"><strong>Estimated Annual Reward:</strong></p>
            <p className="text-2xl font-bold text-purple-600">{(tokenStakeAmount * 0.085).toFixed(2)} $NEST</p>
            <p className="text-xs text-gray-600 mt-2">Based on 8.5% APY</p>
          </div>

          <button className="w-full bg-purple-500 text-white py-3 rounded-lg font-bold hover:bg-purple-600">
            Stake {tokenStakeAmount} Tokens
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-4">Artist Token Earnings</h2>
        <div className="space-y-3">
          {artists
            .sort((a: Artist, b: Artist) => b.tokensEarned - a.tokensEarned)
            .map((artist: Artist) => (
              <div key={artist.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{artist.avatar}</div>
                  <div>
                    <p className="font-bold">{artist.name}</p>
                    <p className="text-xs text-gray-600">{artist.handle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-purple-600">{artist.tokensEarned} $NEST</p>
                  <p className="text-xs text-gray-600">${artist.revenue.toLocaleString()} revenue</p>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
        <h3 className="font-bold text-lg mb-2">How Web3 Works on CreativeNest</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✓ <strong>$NEST Tokens:</strong> Earned by artists through revenue, supporters through patronage</li>
          <li>✓ <strong>Governance:</strong> Vote on platform features, revenue splits, and community direction</li>
          <li>✓ <strong>Smart Contracts:</strong> Automatic revenue distribution to collaborators on every transaction</li>
          <li>✓ <strong>Staking:</strong> Earn yield while helping secure the network</li>
          <li>✓ <strong>Transparency:</strong> All transactions on-chain, fully auditable and decentralized</li>
        </ul>
      </div>
    </div>
  );

  const renderDiscover = (): React.ReactElement => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-4 border border-gray-200 flex gap-2">
        <Search size={20} className="text-gray-400" />
        <input type="text" placeholder="Search artists, skills, styles..." className="w-full outline-none text-sm" />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Artists in Your Realm</h2>
        <div className="space-y-3">
          {artists.map((artist: Artist) => (
            <div key={artist.id} className="bg-white rounded-lg p-5 border border-gray-200 hover:shadow-lg transition cursor-pointer" onClick={() => { setSelectedArtist(artist); setCurrentPage('artist-detail'); }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="text-4xl">{artist.avatar}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{artist.name}</h3>
                    <p className="text-sm text-gray-600">{artist.bio}</p>
                    <p className="text-xs text-purple-600 mt-1">Vibe: {artist.communityVibe}</p>
                  </div>
                </div>
                <button className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-600">Follow</button>
              </div>
              <div className="flex gap-4 text-xs text-gray-600">
                <span>{artist.followers} followers</span>
                <span>{artist.monthlyFunding} supported</span>
                <span className="text-purple-600 font-medium">{artist.tokensEarned} $NEST earned</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCollaborations = (): React.ReactElement => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Create Together</h2>
        <p className="text-sm opacity-90">Join forces with artists across disciplines. Co-create, share revenue, build something meaningful.</p>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Open Collaborations</h3>
          <button className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 flex items-center gap-2">
            <Plus size={16} /> Start Collab
          </button>
        </div>
        <div className="space-y-3">
          {collaborations.map((collab: Collaboration) => (
            <div key={collab.id} className="bg-white rounded-lg p-5 border border-gray-200 hover:shadow-lg transition cursor-pointer" onClick={() => { setSelectedCollab(collab); setCurrentPage('collab-detail'); }}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{collab.title}</h3>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Actively Recruiting</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{collab.description}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {collab.rolesNeeded.map((role: string) => (
                  <span key={role} className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">{role}</span>
                ))}
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="text-gray-600">
                  <span className="mr-4">by {collab.creator}</span>
                  <span>{collab.timeline}</span>
                </div>
                <button className="text-blue-600 font-medium hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderArtistDetail = (): React.ReactElement => (
    <div className="space-y-6">
      <button onClick={() => setCurrentPage('home')} className="text-blue-600 font-medium mb-2">← Back</button>
      
      <div className="bg-white rounded-lg p-8 border border-gray-200">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-6xl">{selectedArtist?.avatar}</div>
            <div>
              <h1 className="text-3xl font-bold">{selectedArtist?.name}</h1>
              <p className="text-gray-600">{selectedArtist?.handle}</p>
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">{selectedArtist?.monthlyFunding}</div>
            <div className="text-xs text-gray-600">Monthly Support</div>
          </div>
        </div>

        <p className="text-lg text-gray-700 mb-6">{selectedArtist?.bio}</p>

        <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
          <div>
            <div className="text-2xl font-bold">{selectedArtist?.followers}</div>
            <div className="text-sm text-gray-600">Followers</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{selectedArtist?.supporterCount}</div>
            <div className="text-sm text-gray-600">Active Supporters</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{selectedArtist?.tokensEarned}</div>
            <div className="text-sm text-gray-600">$NEST Earned</div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-500">
          <p className="text-sm font-medium mb-2">Community Vibe</p>
          <p className="text-sm text-gray-700">{selectedArtist?.communityVibe}</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg mb-6 border-l-4 border-purple-500">
          <p className="text-sm font-medium mb-2">Latest Work</p>
          <p className="text-sm text-gray-700">{selectedArtist?.latestWork}</p>
        </div>

        {selectedArtist?.concerts && selectedArtist.concerts.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Calendar size={20} /> Upcoming Performances</h3>
            <div className="space-y-3">
              {selectedArtist.concerts.map((concert: Concert) => (
                <div key={concert.id} className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
                  <h4 className="font-bold text-lg mb-1">{concert.title}</h4>
                  <p className="text-sm text-gray-700 mb-2">{concert.date} at {concert.time}</p>
                  <div className="flex gap-4 text-sm text-gray-600 mb-3">
                    <span>📍 {concert.venue}</span>
                    <span>🎵 {concert.genre}</span>
                    <span className="font-bold text-orange-600">${concert.ticketPrice}</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-2 mb-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full" 
                      style={{ width: `${(concert.ticketsSold / concert.ticketsAvailable) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{concert.ticketsSold} / {concert.ticketsAvailable} tickets sold</p>
                  <button onClick={() => setSelectedConcert(concert)} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600">Get Tickets</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <h3 className="text-xl font-bold mb-4">Portfolio</h3>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {selectedArtist?.artwork.map((piece: Artwork) => (
            <div key={piece.id} className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-6 text-center border border-gray-300 hover:shadow-lg transition">
              <div className="text-6xl mb-2">{piece.emoji}</div>
              <p className="font-medium text-sm text-gray-800">{piece.title}</p>
              <div className="flex items-center justify-center gap-1 mt-3 text-gray-600">
                <Heart size={16} fill="currentColor" />
                <span className="text-xs">{piece.likes}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button onClick={() => setSupportingArtist(selectedArtist?.id || 0)} className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 flex items-center justify-center gap-2">
            <Heart size={18} /> Become a Supporter
          </button>
          <button className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 flex items-center justify-center gap-2">
            <MessageCircle size={18} /> Send Message
          </button>
        </div>
      </div>
    </div>
  );

  const renderCollabDetail = (): React.ReactElement => (
    <div className="space-y-6">
      <button onClick={() => setCurrentPage('collaborations')} className="text-blue-600 font-medium mb-2">← Back</button>
      
      <div className="bg-white rounded-lg p-8 border border-gray-200">
        <h1 className="text-3xl font-bold mb-2">{selectedCollab?.title}</h1>
        <div className="flex gap-2 mb-4 text-xs">
          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Actively Recruiting</span>
          <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">by {selectedCollab?.creator}</span>
        </div>

        <p className="text-lg text-gray-700 mb-6">{selectedCollab?.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
          <div>
            <div className="font-bold text-gray-800">{selectedCollab?.timeline}</div>
            <div className="text-xs text-gray-600">Timeline</div>
          </div>
          <div>
            <div className="font-bold text-gray-800">{selectedCollab?.revenueShare}</div>
            <div className="text-xs text-gray-600">Revenue Model</div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold mb-3">Roles Needed</h3>
          <div className="flex gap-2 flex-wrap">
            {selectedCollab?.rolesNeeded.map((role: string) => (
              <span key={role} className="bg-purple-100 text-purple-800 px-3 py-2 rounded-lg text-sm font-medium">{role}</span>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-500">
          <p className="text-sm font-medium mb-1">Next Steps</p>
          <p className="text-sm text-gray-700">Join the collaboration chat, introduce yourself, and discuss your creative vision with the team.</p>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 flex items-center justify-center gap-2">
            <Check size={18} /> I'm Interested
          </button>
          <button className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 flex items-center justify-center gap-2">
            <Share2 size={18} /> Share
          </button>
        </div>
      </div>
    </div>
  );

  const renderProfile = (): React.ReactElement => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-8 border border-gray-200">
        <div className="flex items-center gap-4 mb-6">
          <div className="text-6xl">{userProfile.avatar}</div>
          <div>
            <h1 className="text-3xl font-bold">{userProfile.name}</h1>
            <p className="text-gray-600">{userProfile.handle}</p>
          </div>
        </div>

        <p className="text-gray-700 mb-6">{userProfile.bio}</p>

        <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold">{userProfile.followers}</div>
            <div className="text-xs text-gray-600">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{userProfile.following}</div>
            <div className="text-xs text-gray-600">Following</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{userProfile.communityTokens}</div>
            <div className="text-xs text-gray-600">Tokens</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg mb-6 border-l-4 border-purple-500">
          <p className="text-sm font-bold mb-2 flex items-center gap-2">
            <Zap size={18} className="text-yellow-500" /> Community Tokens (Web3 Integration)
          </p>
          <p className="text-sm text-gray-700 mb-3">You've earned <strong>{userProfile.communityTokens} tokens</strong> by supporting artists, collaborating, and contributing to the community.</p>
          <ul className="text-sm text-gray-700 space-y-1 ml-4">
            <li>• Vote on platform governance decisions</li>
            <li>• Unlock exclusive features and early access</li>
            <li>• Earn rewards for community contributions</li>
            <li>• Trade or stake tokens (coming soon)</li>
          </ul>
        </div>

        {myTickets.length > 0 && (
          <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-500">
            <p className="text-sm font-bold mb-3 flex items-center gap-2"><Calendar size={18} /> Your Tickets</p>
            <div className="space-y-2">
              {myTickets.map((ticket: Ticket) => (
                <div key={ticket.id} className="bg-white p-2 rounded border border-blue-200 text-sm">
                  <p className="font-medium">{ticket.concertTitle}</p>
                  <p className="text-xs text-gray-600">{ticket.artistName}</p>
                  <p className="text-xs text-blue-600 font-medium">{ticket.quantity}x tickets - ${ticket.totalPrice}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600">Edit Profile</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {selectedConcert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{selectedConcert.title}</h2>
              <button onClick={() => setSelectedConcert(null)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <p className="text-gray-600 mb-4">{selectedConcert.date} at {selectedConcert.time}</p>
            <p className="text-gray-600 mb-6">{selectedConcert.venue}</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Tickets</label>
              <input 
                type="number" 
                min="1" 
                max={selectedConcert.ticketsAvailable - selectedConcert.ticketsSold}
                value={ticketQuantity}
                onChange={(e) => setTicketQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">${selectedConcert.ticketPrice * ticketQuantity}</span>
              </div>
              <div className="flex justify-between mb-2 pb-2 border-b border-gray-200">
                <span className="text-gray-600">Service Fee:</span>
                <span className="font-medium">${Math.round(selectedConcert.ticketPrice * ticketQuantity * 0.1)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-orange-600">${Math.round(selectedConcert.ticketPrice * ticketQuantity * 1.1)}</span>
              </div>
            </div>

            <button 
              onClick={() => handleBuyTickets(selectedConcert, selectedArtist?.name || 'Unknown')}
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600"
            >
              Complete Purchase
            </button>
          </div>
        </div>
      )}

      <div className="w-64 bg-white border-r border-gray-200 p-4 fixed h-full overflow-y-auto">
        <div className="text-2xl font-bold mb-8 flex items-center gap-2">
          <span className="text-3xl">🌱</span> CreativeNest
        </div>

        <nav className="space-y-2">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'calendar', label: 'Events', icon: Calendar },
            { id: 'discover', label: 'Discover', icon: Compass },
            { id: 'collaborations', label: 'Collaborate', icon: Users },
            { id: 'web3', label: 'Web3', icon: Zap },
            { id: 'profile', label: 'Profile', icon: User },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition ${
                  currentPage === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-8 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
          <p className="text-sm font-bold mb-2 flex items-center gap-2">
            <Zap size={16} /> Web3 Powered
          </p>
          <p className="text-xs text-gray-700">Decentralized governance, token staking, and smart contract revenue splits.</p>
        </div>
      </div>

      <div className="ml-64 flex-1">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10 px-8 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {currentPage === 'home' && 'Home'}
            {currentPage === 'calendar' && 'Events Calendar'}
            {currentPage === 'discover' && 'Discover'}
            {currentPage === 'collaborations' && 'Collaborations'}
            {currentPage === 'web3' && 'Web3 Economics'}
            {currentPage === 'profile' && 'Profile'}
            {currentPage === 'artist-detail' && selectedArtist?.name}
            {currentPage === 'collab-detail' && 'Collaboration Details'}
          </h2>
          <div className="flex items-center gap-4">
            <Zap className="text-yellow-500" size={20} />
            <span className="text-sm font-medium">{userProfile.communityTokens} $NEST</span>
          </div>
        </div>

        <div className="p-8">
          {supportingArtist && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center justify-between">
              <p className="text-green-800 text-sm font-medium">✓ You're now supporting {artists.find((a: Artist) => a.id === supportingArtist)?.name}! 🎉</p>
              <button onClick={() => setSupportingArtist(null)} className="text-green-600 hover:text-green-800">
                <X size={18} />
              </button>
            </div>
          )}

          {currentPage === 'home' && renderHome()}
          {currentPage === 'calendar' && renderCalendar()}
          {currentPage === 'discover' && renderDiscover()}
          {currentPage === 'collaborations' && renderCollaborations()}
          {currentPage === 'web3' && renderWeb3()}
          {currentPage === 'artist-detail' && selectedArtist && renderArtistDetail()}
          {currentPage === 'collab-detail' && selectedCollab && renderCollabDetail()}
          {currentPage === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
}