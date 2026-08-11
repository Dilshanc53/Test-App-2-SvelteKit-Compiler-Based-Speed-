<script lang="ts">
  function handleSave() {
    // Intentionally throw an error when clicked to test error tracking
    throw new Error("Svelte Settings Crash");
  }
</script>

<h1 class="text-4xl font-bold mb-6 text-red-400">Settings</h1>
<p class="text-slate-300 mb-6">
  Clicking the save button will intentionally crash the application to test error monitoring.
</p>

<div class="p-6 bg-slate-800 rounded-xl border border-slate-700 max-w-md">
  <div class="mb-4">
    <label class="block text-sm font-medium mb-2" for="username">Username</label>
    <input 
      type="text" 
      id="username" 
      class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:outline-none focus:border-blue-500"
      placeholder="Enter your username"
    />
  </div>
  
  <button 
    on:click={handleSave}
    class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
  >
    Save Settings
  </button>
</div>
