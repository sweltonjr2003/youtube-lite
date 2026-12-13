<script setup lang="ts">
import BackBar from '../components/BackBar.vue'
import SetupStep from '../components/SetupStep.vue'
import KeyForm from '../components/KeyForm.vue'

interface Step {
  title: string
  hint: string
  link?: { label: string; href: string }
}

const steps: Step[] = [
  {
    title: 'Create a project in Google Cloud Console',
    hint: 'A free Google account is enough to start.',
    link: { label: 'Open Cloud Console', href: 'https://console.cloud.google.com/' },
  },
  {
    title: 'Enable YouTube Data API v3',
    hint: 'In the library, search for the API and turn it on.',
    link: { label: 'Open API library', href: 'https://console.cloud.google.com/apis/library' },
  },
  {
    title: 'Create an API key',
    hint: 'Under Credentials, choose Create credentials → API key. Restrict it to your site, then paste it below.',
  },
]
</script>

<template>
  <div class="setup">
    <BackBar />
    <div class="setup-content">
      <div class="setup-column">
        <header class="setup-header">
          <h1 class="setup-title">Set up your API key</h1>
          <p class="setup-intro">
            youtube-lite needs a YouTube Data API key to search. Get one in three steps.
          </p>
        </header>
        <ol class="setup-steps">
          <SetupStep
            v-for="(step, index) in steps"
            :key="step.title"
            :number="index + 1"
            :title="step.title"
            :hint="step.hint"
            :link="step.link"
          />
        </ol>
        <KeyForm />
        <p class="setup-privacy">Your key is stored in this browser only.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.setup {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.setup-content {
  display: flex;
  flex: 1;
  align-items: flex-start;
  justify-content: center;
  padding: var(--space-24) var(--space-32) var(--space-32);
}

.setup-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-32);
  width: 640px;
  max-width: 100%;
}

.setup-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.setup-title {
  margin: 0;
  font-size: var(--size-title);
  font-weight: 600;
  color: var(--text);
}

.setup-intro {
  margin: 0;
  font-size: var(--size-body);
  color: var(--text-muted);
}

.setup-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.setup-privacy {
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-placeholder);
}

@media (max-width: 768px) {
  .setup-content {
    padding: var(--space-16) var(--space-16) var(--space-24);
  }

  .setup-column {
    width: 100%;
    gap: 28px;
  }
}
</style>
