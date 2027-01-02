// Two-dimensional grains moved by contact forces (spring + damper, friction with memory, rolling resistance = angular stones). Called by tools/grains.mjs.
// Every grain is carried by its neighbours: gravity, no locking, no glue. High friction keeps loose bridges; the vibrating drum lowers friction round itself and shakes, so small grains run into the voids.
// Output (stdout, text): header, radii, then per picture: drum x y, and x y angle of every grain.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NM 4000
#define PM 40000
typedef struct { int i, j; double ft, rt; } Pair;
static double x[NM], y[NM], vx[NM], vy[NM], w[NM], a[NM], r[NM], m[NM], fx[NM], fy[NM], tq[NM], ag[NM]; static int n, np; static Pair P[PM], Q[PM]; static double wf[NM][3], df[NM];
static unsigned long long sd = 20270102; static double rnd(void) { sd ^= sd << 13; sd ^= sd >> 7; sd ^= sd << 17; return (sd >> 11) / 9007199254740992.0; }
static const double X = 2.5, R = 0.75, G = 2.6, KN = 6e6, H = 1e-4, RHO = 2650; static double mu0 = 0.9, mr0 = 0.35, mu1, mr1; static double dx, dy, dvx, dvy, loc; static int vib, drum;
static double near_(int i) { double u = fabs(x[i] - dx), d = vib ? 0.80 : 0.34, top = dy - R, dep = vib ? 2.0 : 0.17; if (!drum || u > d) return 0; double k = (d - u) / (vib ? 0.35 : 0.15); if (k > 1) k = 1; double q = (dep - (top - y[i])) / 0.06; if (q > 1) q = 1; if (q < 0) q = 0; return k * q; }
static int cnt[200][60], cell[200][60][80]; static double px[NM], py[NM];
static void list(void) { memset(cnt, 0, sizeof cnt); const double C = 0.125; for (int i = 0; i < n; i++) { int cx = (x[i] + X) / C, cy = y[i] / C; if (cx < 0) cx = 0; if (cy < 0) cy = 0; if (cy > 59) cy = 59; if (cnt[cx][cy] < 80) cell[cx][cy][cnt[cx][cy]++] = i; px[i] = x[i]; py[i] = y[i]; }
  static int st[NM + 1]; static Pair O[PM]; int no = np; memcpy(O, P, sizeof(Pair) * np); memset(st, 0, sizeof st); for (int k = 0; k < no; k++) st[O[k].i + 1]++; for (int i = 0; i < n; i++) st[i + 1] += st[i]; np = 0;
  for (int i = 0; i < n; i++) { int cx = (x[i] + X) / C, cy = y[i] / C; if (cx < 0) cx = 0; if (cy < 0) cy = 0; if (cy > 59) cy = 59; for (int u = cx - 1; u <= cx + 1; u++) for (int v = cy - 1; v <= cy + 1; v++) { if (u < 0 || v < 0 || u > 199 || v > 59) continue; for (int k = 0; k < cnt[u][v]; k++) { int j = cell[u][v][k]; if (j <= i) continue; double d = r[i] + r[j] + 0.006, ex = x[j] - x[i], ey = y[j] - y[i]; if (ex * ex + ey * ey > d * d) continue; Pair q = { i, j, 0, 0 }; for (int z = st[i]; z < st[i + 1]; z++) if (O[z].j == j) { q = O[z]; break; } if (np < PM) P[np++] = q; } } } }
// contact of i with a body whose normal points from i to the body; returns the normal force
static double touch(int i, int j, double nx, double ny, double ov, double ux, double uy, double ra, double rb, double wb, double *ft, double *rt, double me, double re, double mu, double mr) { double un = ux * nx + uy * ny, c = 2 * 0.45 * sqrt(KN * me), N = KN * ov - c * un; if (N < 0) N = 0; double tx = -ny, ty = nx, ut = ux * tx + uy * ty - (w[i] * ra + wb * rb); *ft -= 0.6 * KN * ut * H; double L = mu * N, T = *ft - 0.3 * c * ut; if (fabs(*ft) > L) *ft = *ft > 0 ? L : -L; if (fabs(T) > L) T = T > 0 ? L : -L;
  double wr = w[i] - wb, kr = 0.5 * KN * re * re * 0.3; *rt -= kr * wr * H; double M = mr * N * re; if (fabs(*rt) > M) *rt = *rt > 0 ? M : -M; double Z = *rt - 0.1 * c * re * re * wr; if (fabs(Z) > M) Z = Z > 0 ? M : -M;
  fx[i] += -N * nx - T * tx; fy[i] += -N * ny - T * ty; tq[i] -= T * ra; if (j >= 0) { fx[j] += N * nx + T * tx; fy[j] += N * ny + T * ty; } tq[i] += Z; if (j >= 0) { tq[j] -= T * rb; tq[j] -= Z; } return N; }
static double Fd, Md = 1150, W0 = 1.0; static double T0 = 0;
static void step(double t, double damp) { for (int i = 0; i < n; i++) { fx[i] = 0; fy[i] = -m[i] * G; tq[i] = 0; ag[i] = near_(i); } Fd = -Md * G * W0; if (vib) Fd += Md * G * 0.75 * sin(2 * M_PI * 30 * t);
  for (int k = 0; k < np; k++) { Pair *p = P + k; int i = p->i, j = p->j; double ex = x[j] - x[i], ey = y[j] - y[i], d2 = ex * ex + ey * ey, s = r[i] + r[j]; if (d2 >= s * s) { p->ft = p->rt = 0; continue; } double d = sqrt(d2), q = 0.5 * (ag[i] + ag[j]), me = m[i] * m[j] / (m[i] + m[j]), re = r[i] * r[j] / s; touch(i, j, ex / d, ey / d, s - d, vx[j] - vx[i], vy[j] - vy[i], r[i], r[j], w[j], &p->ft, &p->rt, me, re, mu0 + (mu1 - mu0) * q, mr0 + (mr1 - mr0) * q); }
  for (int i = 0; i < n; i++) { double z = 0; if (y[i] < r[i]) touch(i, -1, 0, -1, r[i] - y[i], -vx[i], -vy[i], r[i], 0, 0, &wf[i][0], &z, m[i], r[i], 0.9, 0.3); else wf[i][0] = 0; double o = fabs(x[i]) + r[i] - X; if (o > 0) touch(i, -1, x[i] > 0 ? 1 : -1, 0, o, -vx[i], -vy[i], r[i], 0, 0, &wf[i][1], &z, m[i], r[i], 0.3, 0.1);
    if (drum) { double ex = dx - x[i], ey = dy - y[i], d = hypot(ex, ey), s = R + r[i] - d; if (s > 0) { double q0 = fy[i]; touch(i, -1, ex / d, ey / d, s, dvx - vx[i], dvy - vy[i], r[i], R, -dvx / R, &df[i], &z, m[i], r[i], 0.6, 0.1); Fd -= fy[i] - q0; } else df[i] = 0; } }
  for (int i = 0; i < n; i++) { double D = damp + (ag[i] > 0 && vib ? 1.2 : 0); vx[i] += H * (fx[i] / m[i] - D * vx[i]); vy[i] += H * (fy[i] / m[i] - D * vy[i]); w[i] += H * (tq[i] / (0.5 * m[i] * r[i] * r[i]) - 2 * D * w[i]); if (drum && fabs(w[i]) > 9) w[i] = w[i] > 0 ? 9 : -9; if (ag[i] > 0 && drum) { double k = (vib ? 0.9 : 0.6) * ag[i] * sqrt(H) * (r[i] < 0.016 ? 0.55 : 0.28); vx[i] += k * (rnd() - 0.5); vy[i] += k * (rnd() - 0.5) * 0.6; } double v = hypot(vx[i], vy[i]), vm = 0.20; if (v > vm && T0 >= 0) { vx[i] *= vm / v; vy[i] *= vm / v; } x[i] += H * vx[i]; y[i] += H * vy[i]; a[i] += H * w[i]; }
  if (drum) { dvy += H * (Fd / Md - 6 * dvy); dy += H * dvy; dx += H * dvx; } }
static void rebuild(void) { for (int i = 0; i < n; i++) if (hypot(x[i] - px[i], y[i] - py[i]) > 0.0028) { list(); return; } }
static double ss(double t, double a0, double b) { double u = (t - a0) / (b - a0); u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); }
int main(int ac, char **av) { double ps[3][4] = { { 0, 3.6, -1.75, 1.75 }, { 3.6, 9.2, 1.75, -1.75 }, { 9.2, 12.6, -1.75, 1.75 } }; double A = 2 * X * 0.66 * 0.74; double a1 = 0.60 * A, a2 = 0.20 * A, a3 = 0.20 * A; (void)ac; (void)av;
  while (a1 > 0) { double q = 0.040 + 0.022 * rnd(); r[n++] = q; a1 -= M_PI * q * q; } while (a2 > 0) { double q = 0.019 + 0.013 * rnd(); r[n++] = q; a2 -= M_PI * q * q; } while (a3 > 0) { double q = 0.0095 + 0.0045 * rnd(); r[n++] = q; a3 -= M_PI * q * q; }
  for (int i = n - 1; i > 0; i--) { int j = rnd() * (i + 1); double q = r[i]; r[i] = r[j]; r[j] = q; }
  // start: no grain touches another, all at rest, loosely spread; then gravity
  { int *o = malloc(n * sizeof *o); for (int i = 0; i < n; i++) o[i] = i; for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (r[o[j]] > r[o[i]]) { int q = o[i]; o[i] = o[j]; o[j] = q; } for (int k = 0; k < n; k++) { int i = o[k]; double top = 1.25; for (int z = 0;; z++) { x[i] = (2 * rnd() - 1) * (X - r[i]); y[i] = r[i] + rnd() * (top - 2 * r[i]); int ok = 1; for (int q = 0; q < k && ok; q++) if (hypot(x[o[q]] - x[i], y[o[q]] - y[i]) < r[i] + r[o[q]] + 0.0005) ok = 0; if (ok) break; if (z > 3000) { top += 0.02; z = 0; } } } free(o); }
  for (int i = 0; i < n; i++) m[i] = RHO * M_PI * r[i] * r[i]; mu1 = mu0; mr1 = mr0; list(); for (int s = 0; s < 70000; s++) { step(0, s < 50000 ? 2.0 : 6.0); if (s % 5 == 0) rebuild(); }
  drum = 1; dx = -1.75; { dy = 0; for (int i = 0; i < n; i++) { double u = fabs(x[i] - dx); if (u < R + r[i]) { double q = y[i] + sqrt((R + r[i]) * (R + r[i]) - u * u); if (q > dy) dy = q; } } }
  int F = 379; double te = 12.6; fprintf(stderr, "n %d\n", n); printf("%d %d\n", n, F); for (int i = 0; i < n; i++) printf("%.5f ", r[i]); printf("\n"); double t = 0;
  for (int f = 0; f < F; f++) { printf("%.5f %.5f", dx, dy); for (int i = 0; i < n; i++) printf(" %.5f %.5f %.4f", x[i], y[i], a[i]); printf("\n"); int ns = (int)round(1 / (30 * H)); double h = 1.0 / 30 / ns; (void)h;
    for (int s = 0; s < ns; s++) { int p = t < 3.6 ? 0 : t < 9.2 ? 1 : 2; double u0 = ss(t, ps[p][0], ps[p][1]), u1 = ss(t + H, ps[p][0], ps[p][1]); dvx = (ps[p][3] - ps[p][2]) * (u1 - u0) / H; vib = p > 0; mu1 = vib ? 0.10 : 0.06; mr1 = 0; W0 = vib ? 1.0 : 0.7; step(t, 0.6); if (s % 5 == 0) rebuild(); t += H; } if (t > te + 1) break; }
  return 0; }
