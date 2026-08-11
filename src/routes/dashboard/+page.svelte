<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<h1 class="text-4xl font-bold mb-6 text-orange-400">Dashboard</h1>
<div class="p-6 bg-slate-800 rounded-xl border border-slate-700">
  <h2 class="text-2xl font-semibold mb-4">Server-Side Data</h2>
  <p class="text-slate-300 mb-2">{data.message}</p>
  <p class="text-sm text-slate-500">Loaded at: {data.timestamp}</p>
</div>
