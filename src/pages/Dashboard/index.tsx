import React from 'react'
import Card from '../../components/common/Card'
import { Container, Grid, Typography, Box, AppBar, Toolbar, Switch, FormControlLabel } from '@mui/material'
import { useTheme as useAppTheme } from '../../hooks/useTheme'
import { useTranslation } from 'react-i18next'

export default function DashboardPage() {
  const { t } = useTranslation()

  const cards = [
    { title: t('hook_generator'), description: t('hook_generator_desc'), color: '#6B46C1', path: '/hook-generator' },
    { title: t('caption_generator'), description: t('caption_generator_desc'), color: '#059669', path: '/caption-generator' },
    { title: t('hashtag_generator'), description: t('hashtag_generator_desc'), color: '#D97706' },
    { title: t('qr_generator'), description: t('qr_generator_desc'), color: '#2563EB', path: '/qr-generator' },
    { title: t('image_to_pdf'), description: t('image_to_pdf_desc'), color: '#BE185D', path: '/image-to-pdf' },
    { title: t('merge_pdf'), description: t('merge_pdf_desc'), color: '#6D28D9' },
    { title: t('compress_pdf'), description: t('compress_pdf_desc'), color: '#059669' },
    { title: t('pdf_to_image'), description: t('pdf_to_image_desc'), color: '#D97706' },
  ]

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <AppBar position="static" color="transparent" elevation={0} sx={{ mb: 3 }}>
        <Toolbar disableGutters>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {t('creator_hub')}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ mr: 2 }}>{t('home_my_tools')}</Box>
            <ThemeToggle />
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ textAlign: 'left', mb: 3 }}>
        <Typography variant="h1" sx={{ fontSize: { xs: 30, md: 56 } }}>
          {t('welcome_banner')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('dashboard_subtext')}
        </Typography>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          {t('popular_tools')}
        </Typography>
        <Grid container spacing={2}>
          {cards.map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card title={c.title} description={c.description} color={c.color} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  )
}

function ThemeToggle() {
  const { theme, setTheme } = useAppTheme()
  const checked = theme === 'dark'
  const { t } = useTranslation()
  return (
    <FormControlLabel
      control={<Switch checked={checked} onChange={() => setTheme(checked ? 'light' : 'dark')} />}
      label={checked ? t('dark') : t('light')}
    />
  )
}
