import React, { useState, useEffect, useRef } from 'react';
import { PosseMember } from '../types/cowboy';
import { BROTHERS_DATA } from '../data/brothersData';
import { westernAudio } from '../services/westernAudio';

interface FanRegistrationProps {
  preselectedBrother?: string;
}

export const FanRegistration: React.FC<FanRegistrationProps> = ({ preselectedBrother }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [alias, setAlias] = useState('');
  const [hometown, setHometown] = useState('');
  const [favoriteBrother, setFavoriteBrother] = useState(preselectedBrother || 'Wyatt Lone-Wolf');
  const [role, setRole] = useState('Range Scout');
  const [personalMotto, setPersonalMotto] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredMember, setRegisteredMember] = useState<PosseMember | null>(null);
  const [posseList, setPosseList] = useState<PosseMember[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Suggested Roles
  const roles = [
    'Range Scout',
    'Campfire Balladeer',
    'Bronc Wrangler',
    'Trail Navigator',
    'Blacksmith Apprentice',
    'Saloon High Roller',
    'Night Sky Sentry',
  ];

  // Fetch current members
  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/fans/list');
      const data = await res.json();
      if (data.members) {
        setPosseList(data.members);
      }
    } catch {
      // Local fallback
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    if (preselectedBrother) {
      setFavoriteBrother(preselectedBrother);
    }
  }, [preselectedBrother]);

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !fullName.trim()) {
      setError('Please provide your name and email to join the posse.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/fans/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          fullName: fullName.trim(),
          alias: alias.trim() || 'Desert Rider',
          favoriteBrother,
          hometown: hometown.trim() || 'Phoenix, AZ',
          role,
          personalMotto: personalMotto.trim() || 'Stand tall, ride straight, never look back.',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed.');
      }

      westernAudio.triggerSoundEffect('spurs');
      setRegisteredMember(data.member);
      fetchMembers();
    } catch (err: any) {
      setError(err.message || 'Could not register at this time.');
    } finally {
      setLoading(false);
    }
  };

  // Render downloadable Certificate & Pass to Canvas
  useEffect(() => {
    if (!registeredMember || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background parchment tone
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
    gradient.addColorStop(0, '#fdfbf7');
    gradient.addColorStop(0.5, '#f4ecd8');
    gradient.addColorStop(1, '#ebe0c4');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 800);

    // Subtle leather-burned outer border
    ctx.strokeStyle = '#42281a';
    ctx.lineWidth = 14;
    ctx.strokeRect(24, 24, 1152, 752);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, 1128, 728);

    // Corner decorative stars
    ctx.fillStyle = '#d97706';
    ctx.font = '24px serif';
    ctx.fillText('★', 48, 68);
    ctx.fillText('★', 1130, 68);
    ctx.fillText('★', 48, 746);
    ctx.fillText('★', 1130, 746);

    // Header Title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2c1a11';
    ctx.font = 'bold 22px "Cinzel", Georgia, serif';
    ctx.fillText('OFFICIAL POSSE COMMISSION · PHOENIX, ARIZONA', 600, 100);

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 50px "Cinzel", Georgia, serif';
    ctx.fillText('LONE WOLF WESTERN COWBOYS', 600, 165);

    ctx.fillStyle = '#5c3a21';
    ctx.font = 'italic 20px "Playfair Display", Georgia, serif';
    ctx.fillText('This certifies that the undersigned has ridden into the Sonoran camp and is sworn as an honorary brother/sister of the herd.', 600, 215);

    // Divider line
    ctx.strokeStyle = '#8c532b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(250, 245);
    ctx.lineTo(950, 245);
    ctx.stroke();

    // Member Identity Box
    ctx.fillStyle = '#22150d';
    ctx.font = 'bold 44px "Cinzel", Georgia, serif';
    ctx.fillText(registeredMember.fullName.toUpperCase(), 600, 315);

    ctx.fillStyle = '#d97706';
    ctx.font = 'italic bold 28px "Playfair Display", serif';
    ctx.fillText(`“${registeredMember.alias}”`, 600, 360);

    // Details Grid
    ctx.textAlign = 'left';
    ctx.fillStyle = '#42281a';
    ctx.font = 'bold 18px "Cinzel", sans-serif';
    ctx.fillText('OFFICIAL BADGE ID:', 260, 430);
    ctx.fillText('HOMETOWN:', 260, 480);
    ctx.fillText('FAVORITE BROTHER:', 260, 530);
    ctx.fillText('RANCH DISPATCH ROLE:', 260, 580);

    ctx.fillStyle = '#1a0f0a';
    ctx.font = '20px "Outfit", sans-serif';
    ctx.fillText(registeredMember.badgeNumber, 520, 430);
    ctx.fillText(registeredMember.hometown, 520, 480);
    ctx.fillText(registeredMember.favoriteBrother, 520, 530);
    ctx.fillText(registeredMember.role, 520, 580);

    // Personal Motto Box
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3d2516';
    ctx.font = 'italic 19px "Playfair Display", Georgia, serif';
    ctx.fillText(`“${registeredMember.personalMotto}”`, 600, 645);

    // Bottom Signatures & Seal
    ctx.textAlign = 'left';
    ctx.strokeStyle = '#42281a';
    ctx.beginPath();
    ctx.moveTo(180, 720);
    ctx.lineTo(440, 720);
    ctx.stroke();

    ctx.fillStyle = '#1c100a';
    ctx.font = 'italic 20px "Playfair Display", cursive';
    ctx.fillText('Wyatt Lone-Wolf', 210, 712);
    ctx.font = '12px "Cinzel", sans-serif';
    ctx.fillText('RANGE BOSS & HEAD WRANGLER', 200, 740);

    // Seal on right
    ctx.textAlign = 'right';
    ctx.beginPath();
    ctx.moveTo(760, 720);
    ctx.lineTo(1020, 720);
    ctx.stroke();

    ctx.fillStyle = '#1c100a';
    ctx.font = '16px "Outfit", sans-serif';
    ctx.fillText(`Issued: ${registeredMember.joinDate}`, 970, 712);
    ctx.font = '12px "Cinzel", sans-serif';
    ctx.fillText('SUPERSTITION MOUNTAINS, PHX AZ', 1010, 740);

    // Official Wax Stamp in center
    ctx.textAlign = 'center';
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.arc(600, 715, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px "Cinzel", sans-serif';
    ctx.fillText('LONE WOLF', 600, 712);
    ctx.fillText('VERIFIED', 600, 724);
  }, [registeredMember]);

  // Download Certificate Image
  const handleDownloadCertificate = () => {
    if (!canvasRef.current || !registeredMember) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${registeredMember.badgeNumber}-lonewolf-posse-certificate.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="posse-club" className="w-full py-20 bg-[#120d09] text-[#f5eedf] border-b border-[#382417]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Official Ranch Fan Registry</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Join the Brotherhood</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Lone Wolf Western Posse Club
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Sign up with your email to earn an official Lone Wolf Posse badge number, receive your downloadable personalized membership certificate, and ride alongside the 7 brothers.
          </p>
        </div>

        {/* 2-Column Split: Registration Form vs Member Pass Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Registration Form */}
          <div className="lg:col-span-6 bg-[#1a110a] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold western-header text-[#fffaf0] mb-2">
              Frontier Registration Form
            </h3>
            <p className="text-xs text-[#a89582] mb-6">
              Fill in your details below to obtain your sworn credentials and custom downloadable ranch pass.
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-950/60 border border-red-800 rounded-lg text-xs text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Full Cowboy / Cowgirl Name <span className="text-[#d97706]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Samuel Cody"
                  className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6e5845] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-[#d97706]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. scody@frontier.net"
                  className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6e5845] outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Cowboy Moniker / Alias
                  </label>
                  <input
                    type="text"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="e.g. Copper King"
                    className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6e5845] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Hometown / State
                  </label>
                  <input
                    type="text"
                    value={hometown}
                    onChange={(e) => setHometown(e.target.value)}
                    placeholder="e.g. Tucson, Arizona"
                    className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6e5845] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Favorite Brother
                  </label>
                  <select
                    value={favoriteBrother}
                    onChange={(e) => setFavoriteBrother(e.target.value)}
                    className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] outline-none transition-colors cursor-pointer"
                  >
                    {BROTHERS_DATA.map((b) => (
                      <option key={b.id} value={b.name} className="bg-[#1a110a] text-[#f5eedf]">
                        {b.name} ({b.lifestyleCategory})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Honorary Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] outline-none transition-colors cursor-pointer"
                  >
                    {roles.map((r) => (
                      <option key={r} value={r} className="bg-[#1a110a] text-[#f5eedf]">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Personal Cowboy Motto
                </label>
                <input
                  type="text"
                  value={personalMotto}
                  onChange={(e) => setPersonalMotto(e.target.value)}
                  placeholder="e.g. Never trade your saddle for a soft chair."
                  className="w-full bg-[#120a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6e5845] outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3.5 px-6 font-bold text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg hover:shadow-amber-900/40 transition-all western-header cursor-pointer"
              >
                {loading ? 'Issuing Credentials...' : 'Sign Frontier Registry & Get Pass'}
              </button>
            </form>
          </div>

          {/* Right Column: Live Badge / Certificate Preview */}
          <div className="lg:col-span-6 bg-[#18110b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold">
                  {registeredMember ? 'Your Issued Credentials' : 'Membership Pass Preview'}
                </span>
                {registeredMember && (
                  <span className="text-xs font-mono text-[#a89582] bg-[#22160e] px-2.5 py-1 rounded border border-[#3b2416]">
                    {registeredMember.badgeNumber}
                  </span>
                )}
              </div>

              {/* Interactive Pass Card */}
              <div className="relative bg-gradient-to-br from-[#f8f4ea] to-[#e8dcbf] text-[#2c1a11] rounded-xl p-6 border-4 border-[#523320] shadow-inner mb-6">
                <div className="flex justify-between items-start mb-4 border-b border-[#a88a6d] pb-3">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#8c532b] block uppercase">
                      LONE WOLF RANCH · PHOENIX AZ
                    </span>
                    <h4 className="text-xl font-bold font-serif text-[#22140c]">
                      {registeredMember ? registeredMember.fullName : (fullName || 'YOUR NAME')}
                    </h4>
                    <span className="text-xs italic text-[#b45309]">
                      “{registeredMember ? registeredMember.alias : (alias || 'Frontier Alias')}”
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-[#991b1b] bg-[#991b1b] text-white flex items-center justify-center text-[10px] font-bold text-center leading-none">
                    LONE<br />WOLF
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                  <div>
                    <span className="text-[10px] text-[#785a42] block uppercase font-semibold">Badge ID:</span>
                    <span className="font-mono font-bold text-[#1a0f0a]">
                      {registeredMember ? registeredMember.badgeNumber : 'LW-PENDING'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#785a42] block uppercase font-semibold">Hometown:</span>
                    <span className="font-semibold text-[#1a0f0a]">
                      {registeredMember ? registeredMember.hometown : (hometown || 'Phoenix, AZ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#785a42] block uppercase font-semibold">Favorite Brother:</span>
                    <span className="font-semibold text-[#b45309]">{favoriteBrother}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#785a42] block uppercase font-semibold">Ranch Role:</span>
                    <span className="font-semibold text-[#1a0f0a]">{role}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#bfa285] text-[11px] italic text-[#4a2e1c]">
                  “{registeredMember ? registeredMember.personalMotto : (personalMotto || 'Stand tall, ride straight, never look back.')}”
                </div>
              </div>

              {/* Hidden canvas for high-res generation */}
              <canvas ref={canvasRef} className="hidden" />

              {registeredMember ? (
                <div className="bg-[#24170f] border border-[#4d301c] rounded-xl p-4 text-xs text-[#d8c8b4] mb-4">
                  <div className="flex items-center gap-2 text-[#d97706] font-semibold mb-1 text-sm">
                    <span>✓</span>
                    <span>Welcome to the Pack, {registeredMember.fullName}!</span>
                  </div>
                  <p className="leading-relaxed">
                    Your official badge <span className="font-mono font-bold text-white">{registeredMember.badgeNumber}</span> is recorded. Your high-resolution certificate is ready to save.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#9d8975] leading-relaxed mb-4">
                  Upon clicking submit, your official certificate will be stamped with the Lone Wolf wax seal and signed by Range Boss Wyatt Lone-Wolf.
                </p>
              )}
            </div>

            {registeredMember && (
              <button
                onClick={handleDownloadCertificate}
                className="w-full py-3 px-6 font-bold text-xs md:text-sm text-[#140b05] bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 western-header"
              >
                <span>↓</span>
                <span>Download Official Posse Certificate (PNG)</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Posse Roster / Fan Wall */}
        <div className="bg-[#18110b] border border-[#3e2718] rounded-2xl p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#301d12]">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-medium block">
                Roster of Honorary Wranglers
              </span>
              <h4 className="text-2xl font-bold western-header text-[#fffaf0]">
                Live Lone Wolf Posse Wall
              </h4>
            </div>
            <div className="text-xs text-[#a89582] bg-[#22160e] px-3.5 py-1.5 rounded-lg border border-[#3b2416]">
              Total Sworn Members: <span className="text-[#d97706] font-bold font-mono">{posseList.length}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {posseList.slice(0, 8).map((member) => (
              <div
                key={member.id}
                className="bg-[#20150d] border border-[#382315] hover:border-[#5a3a24] rounded-xl p-4 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[11px] font-mono text-[#d97706] bg-[#120a06] px-2 py-0.5 rounded">
                    {member.badgeNumber}
                  </span>
                  <span className="text-[10px] text-[#8f7a68]">{member.joinDate}</span>
                </div>
                <div className="font-bold text-sm text-[#fffaf0] mb-0.5">{member.fullName}</div>
                <div className="text-xs italic text-[#d97706] mb-2">“{member.alias}”</div>
                <div className="text-xs text-[#a89582] mb-1">
                  <strong className="text-[#c4b5a2]">Allied:</strong> {member.favoriteBrother}
                </div>
                <div className="text-xs text-[#8f7a68] truncate mb-2">
                  {member.hometown} · {member.role}
                </div>
                <p className="text-[11px] italic text-[#bfad97] line-clamp-2 border-t border-[#2e1d12] pt-2">
                  “{member.personalMotto}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
