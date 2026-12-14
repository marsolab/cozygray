import type { APIRoute, GetStaticPaths } from 'astro';
import { strToU8, zipSync } from 'fflate';
import { platforms, themePackage } from '../../theme';

export const getStaticPaths: GetStaticPaths = () =>
  [...new Set(platforms.map((platform) => platform.format))].map((format) => {
    const { filename, files } = themePackage(format);
    return { params: { file: `${format ?? 'palette'}/${filename}` }, props: { files } };
  });

export const GET: APIRoute = ({ props }) => {
  const files: ReturnType<typeof themePackage>['files'] = props.files;
  if (files.length === 1) return new Response(files[0].content);
  const archive = zipSync(
    Object.fromEntries(files.map((file) => [file.filename, strToU8(file.content)])),
    { mtime: new Date(2000, 0, 1) },
  );
  return new Response(new Uint8Array(archive), { headers: { 'Content-Type': 'application/zip' } });
};
