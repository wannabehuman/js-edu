<script lang="ts">
  import TrackIndex from '$lib/components/TrackIndex.svelte';
  import { TRACKS, chaptersOf } from '$lib/content/chapters';
</script>

<TrackIndex track={TRACKS.svelte} chapters={chaptersOf('svelte')} />
