<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<div class="min-h-screen bg-slate-900 text-slate-100 font-sans">
  <nav class="p-4 border-b border-slate-800 flex gap-4">
    <a href="/" class="hover:text-blue-400">Home</a>
    <a href="/dashboard" class="hover:text-blue-400">Dashboard</a>
    <a href="/about" class="hover:text-blue-400">About</a>
    <a href="/settings" class="hover:text-blue-400">Settings</a>
  </nav>

  <main class="p-8 max-w-4xl mx-auto">
    {@render children()}
  </main>
</div>
