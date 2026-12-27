import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Search,
  ShieldCheck,
  Swords,
  Trophy,
} from 'lucide-react';
import { ARENA_PLAYERS, ArenaPlayer, OFFICIAL_LINKS } from '../data/interactupData';

const TERRITORY_COLORS = [
  '#8b5cf6', // Violet
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#38bdf8', // Sky
  '#f43f5e', // Rose
  '#a855f7', // Purple
];

export const StreakArena3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedRank, setSelectedRank] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [certQuery, setCertQuery] = useState('IU-CERT-2026-0001');
  const [certResult, setCertResult] = useState<ArenaPlayer | null | 'not_found'>(ARENA_PLAYERS[0]);
  const [challengedPlayer, setChallengedPlayer] = useState<string | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  const selectedPlayer = useMemo(
    () => ARENA_PLAYERS.find((p) => p.rank === selectedRank) || ARENA_PLAYERS[0],
    [selectedRank]
  );

  const filteredPlayers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return ARENA_PLAYERS;
    return ARENA_PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.campus.toLowerCase().includes(q) ||
        p.certId.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 620;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(8.5, 8.2, 10.5);
    camera.lookAt(0, 0, 0);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xe0e7ff, 1.3);
    dirLight.position.set(8, 14, 6);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0x34d399, 0.6);
    rimLight.position.set(-8, 6, -8);
    scene.add(rimLight);

    // Subtle Grid Base
    const grid = new THREE.GridHelper(12, 12, 0x3f3f46, 0x27272a);
    grid.position.y = -0.05;
    scene.add(grid);

    // Build 3D Progressive Conquest Blocks grouped by players
    const group = new THREE.Group();
    scene.add(group);

    const meshes: { mesh: THREE.Mesh; rank: number; baseY: number }[] = [];
    const cols = 8;
    let idx = 0;

    ARENA_PLAYERS.forEach((player, pIdx) => {
      const color = new THREE.Color(TERRITORY_COLORS[pIdx % TERRITORY_COLORS.length]);
      const count = Math.min(player.blocks, 12);
      for (let b = 0; b < count; b++) {
        const gx = (idx % cols) - cols / 2 + 0.5;
        const gz = Math.floor(idx / cols) - 4 + 0.5;
        const h = 0.45 + (player.centralEvents * 0.18) + (b % 3) * 0.18;

        const geo = new THREE.BoxGeometry(0.84, h, 0.84);
        const mat = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.28,
          metalness: 0.2,
          emissive: player.rank === selectedRank ? color : new THREE.Color(0x000000),
          emissiveIntensity: player.rank === selectedRank ? 0.35 : 0.04,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(gx * 1.05, h / 2, gz * 1.05);
        group.add(mesh);
        meshes.push({ mesh, rank: player.rank, baseY: h / 2 });
        idx++;
      }
    });

    // Pointer interaction (drag to rotate + click to select)
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.45;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const domEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.abs(e.clientX - prevX) < 3) {
        const rect = domEl.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes.map((m) => m.mesh));
        if (hits.length > 0) {
          const hit = meshes.find((m) => m.mesh === hits[0].object);
          if (hit) setSelectedRank(hit.rank);
        }
      }
      isDragging = false;
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    const animate = (t: number) => {
      targetRotY += 0.0018;
      group.rotation.y += (targetRotY - group.rotation.y) * 0.08;

      meshes.forEach((item, mIdx) => {
        const isSel = item.rank === selectedRank;
        const bob = isSel ? Math.sin(t * 0.004 + mIdx * 0.3) * 0.08 : 0;
        item.mesh.position.y = item.baseY + bob;
      });

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 620;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      meshes.forEach((m) => {
        m.mesh.geometry.dispose();
        (m.mesh.material as THREE.Material).dispose();
      });
      renderer?.dispose();
    };
  }, [selectedRank]);

  const handleVerifyCert = (e: React.FormEvent) => {
    e.preventDefault();
    const q = certQuery.trim().toUpperCase();
    if (!q) {
      setCertResult(null);
      return;
    }
    const found = ARENA_PLAYERS.find((p) => p.certId.toUpperCase() === q);
    setCertResult(found || 'not_found');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
            <Trophy className="h-3.5 w-3.5" />
            <span>Progressive Conquest &amp; Verified Credentials</span>
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">
            Streak Arena 3D &amp; Certificate Registry
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700 dark:text-stone-300">
            Winning weekend speaking showcases mints territory blocks on the 3D Arena landmass,
            while 1v1 debate challenges let speakers capture rival territory. HR &amp; colleges
            can verify any achievement ID below.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 shadow-sm dark:border-stone-800 dark:bg-ink-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-stone-400">
              Season Blocks Minted
            </div>
            <div className="font-display text-lg font-extrabold text-ink-900 tabular-nums dark:text-white">
              71 <span className="text-xs font-medium text-ink-500 dark:text-stone-400">/ 10,000 Frontier Slots</span>
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            Active Season
          </span>
        </div>
      </div>

      {/* 3D Map + Active Player Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="stage-grid-bg relative overflow-hidden rounded-3xl border border-stone-800 bg-ink-950 p-5 text-white shadow-xl lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                Interactive 3D Frontier
              </span>
              <p className="text-xs text-stone-400">
                Drag to orbit · Click any block or select a speaker from the leaderboard
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedRank(1)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-stone-300 hover:bg-white/10"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Focus #1</span>
            </button>
          </div>

          {webglReady ? (
            <div ref={mountRef} className="h-[320px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]" />
          ) : (
            <div className="grid h-[320px] grid-cols-6 gap-2 p-4">
              {ARENA_PLAYERS.map((p, i) => (
                <button
                  key={p.rank}
                  type="button"
                  onClick={() => setSelectedRank(p.rank)}
                  className="flex flex-col items-center justify-center rounded-xl border border-white/15 p-3 text-center"
                  style={{ backgroundColor: `${TERRITORY_COLORS[i]}33` }}
                >
                  <span className="font-mono text-lg font-bold">{p.blocks}</span>
                  <span className="text-[11px]">{p.name}</span>
                </button>
              ))}
            </div>
          )}

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-[11px] text-stone-300">
            {ARENA_PLAYERS.map((p, i) => (
              <button
                key={p.rank}
                type="button"
                onClick={() => setSelectedRank(p.rank)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 transition ${
                  selectedRank === p.rank ? 'bg-white/15 text-white font-semibold' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: TERRITORY_COLORS[i % TERRITORY_COLORS.length] }}
                />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Block / Player Inspector + Certificate Verifier */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Player Territory Card */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-violet dark:bg-violet-500/20 dark:text-violet-300">
                  RANK #{selectedPlayer.rank} TERRITORY
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
                  {selectedPlayer.name}
                </h2>
                <p className="text-xs font-medium text-ink-500 dark:text-stone-400">
                  {selectedPlayer.campus}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                <Flame className="h-3.5 w-3.5 text-orange-500" />
                <span>{selectedPlayer.streakDays}d Streak</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-stone-200 bg-paper-50 p-3 text-center dark:border-stone-800 dark:bg-ink-950">
                <div className="font-mono text-xl font-extrabold text-ink-900 dark:text-white">
                  {selectedPlayer.blocks}
                </div>
                <div className="text-[11px] text-ink-500 dark:text-stone-400">Blocks</div>
              </div>
              <div className="rounded-xl border border-stone-200 bg-paper-50 p-3 text-center dark:border-stone-800 dark:bg-ink-950">
                <div className="font-mono text-xl font-extrabold text-ink-900 dark:text-white">
                  {selectedPlayer.centralEvents}
                </div>
                <div className="text-[11px] text-ink-500 dark:text-stone-400">Central Wins</div>
              </div>
              <div className="rounded-xl border border-stone-200 bg-paper-50 p-3 text-center dark:border-stone-800 dark:bg-ink-950">
                <div className="font-mono text-xl font-extrabold text-ink-900 dark:text-white">
                  {selectedPlayer.opponentsDefeated}
                </div>
                <div className="text-[11px] text-ink-500 dark:text-stone-400">1v1 Wins</div>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-stone-50 px-3.5 py-2.5 text-xs text-ink-700 dark:bg-stone-800/70 dark:text-stone-300">
              <span className="font-semibold text-ink-900 dark:text-white">Latest Capture:</span>{' '}
              {selectedPlayer.recentEvent}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setChallengedPlayer(selectedPlayer.name)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-violet dark:bg-white dark:text-ink-950 dark:hover:bg-violet-400"
              >
                <Swords className="h-3.5 w-3.5" />
                <span>Send 1v1 Speaking Challenge</span>
              </button>
              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-semibold text-ink-700 hover:border-ink-900 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-500"
              >
                Enter Next Event
              </a>
            </div>

            {challengedPlayer === selectedPlayer.name && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                1v1 JAM/Debate challenge request queued for <strong>{selectedPlayer.name}</strong>!
                Join the weekend WhatsApp Arena to lock your match slot.
              </div>
            )}
          </div>

          {/* Instant Certificate ID Verifier */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-900">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                Verify Certificate by ID
              </h3>
            </div>
            <p className="mt-1 text-xs text-ink-500 dark:text-stone-400">
              For recruiters, universities &amp; placement cells. Exact ID lookup prevents duplicate-name confusion.
            </p>

            <form onSubmit={handleVerifyCert} className="mt-3 flex gap-2">
              <input
                type="text"
                value={certQuery}
                onChange={(e) => setCertQuery(e.target.value)}
                placeholder="e.g. IU-CERT-2026-0001"
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 font-mono text-xs text-ink-900 focus:border-brand-violet focus:outline-none dark:border-stone-700 dark:bg-ink-950 dark:text-white"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-brand-violet px-4 py-2 text-xs font-bold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                Verify
              </button>
            </form>

            {/* Quick sample chips */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['IU-CERT-2026-0001', 'IU-CERT-2026-0142', 'IU-CERT-2026-0219'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setCertQuery(sample);
                    const found = ARENA_PLAYERS.find((p) => p.certId === sample);
                    setCertResult(found || null);
                  }}
                  className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-700 hover:bg-violet-100 hover:text-brand-violet dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-violet-500/20 dark:hover:text-violet-300"
                >
                  {sample}
                </button>
              ))}
            </div>

            {certResult && certResult !== 'not_found' && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs dark:border-emerald-500/30 dark:bg-emerald-500/15">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <div>
                  <div className="font-bold text-emerald-950 dark:text-emerald-200">
                    Verified Authentic · {certResult.name} ({certResult.campus})
                  </div>
                  <div className="mt-0.5 text-emerald-800 dark:text-emerald-300">
                    Event: {certResult.recentEvent} · {certResult.blocks} Arena Blocks Earned
                  </div>
                </div>
              </div>
            )}
            {certResult === 'not_found' && (
              <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200">
                No matching record for <span className="font-mono font-bold">{certQuery}</span>. Try
                one of the verified sample IDs above.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Conquest Leaderboard */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-ink-900">
        <div className="flex flex-col justify-between gap-3 border-b border-stone-200 p-6 dark:border-stone-800 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-brand-violet dark:text-violet-400" />
            <div>
              <h2 className="font-display text-xl font-bold text-ink-900 dark:text-white">
                Conquest Leaderboard
              </h2>
              <p className="text-xs text-ink-500 dark:text-stone-400">
                Official Rank: Blocks Owned → Unique Opponents Defeated → Central Events Won
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-500 dark:text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search speaker or campus..."
              className="w-full rounded-xl border border-stone-300 bg-white py-2 pl-9 pr-3 text-xs text-ink-900 focus:border-brand-violet focus:outline-none dark:border-stone-700 dark:bg-ink-950 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-50 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:bg-ink-950 dark:text-stone-400">
              <tr>
                <th className="px-6 py-3">Rank</th>
                <th className="px-6 py-3">Speaker</th>
                <th className="px-6 py-3">Campus / Chapter</th>
                <th className="px-6 py-3 text-right">Blocks</th>
                <th className="px-6 py-3 text-right">Events</th>
                <th className="px-6 py-3 text-right">1v1 Wins</th>
                <th className="px-6 py-3 text-right">Certificate ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {filteredPlayers.map((p) => (
                <tr
                  key={p.rank}
                  onClick={() => setSelectedRank(p.rank)}
                  className={`cursor-pointer transition ${
                    selectedRank === p.rank
                      ? 'bg-violet-50/70 dark:bg-violet-500/15'
                      : 'hover:bg-stone-50 dark:hover:bg-stone-800/60'
                  }`}
                >
                  <td className="px-6 py-3.5 font-mono font-bold text-ink-900 dark:text-white">
                    #{p.rank}
                  </td>
                  <td className="px-6 py-3.5 font-semibold text-ink-900 dark:text-white">
                    {p.name}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-ink-700 dark:text-stone-300">
                    {p.campus}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono font-bold text-brand-violet dark:text-violet-400">
                    {p.blocks}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono text-ink-700 dark:text-stone-300">
                    {p.centralEvents}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono text-ink-700 dark:text-stone-300">
                    {p.opponentsDefeated}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono text-xs text-ink-500 dark:text-stone-400">
                    {p.certId}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
