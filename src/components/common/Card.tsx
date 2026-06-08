import React from 'react'
import { Card as MUICard, CardContent, CardActions, Button, Avatar, Typography, Box } from '@mui/material'

type CardProps = {
  title: string
  description?: string
  actionLabel?: string
  color?: string
  onOpen?: () => void
}

export default function Card({ title, description, actionLabel = 'Open Tool', color = '#6b46c1', onOpen }: CardProps) {
  return (
    <MUICard variant="outlined" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 140 }}>
      <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Avatar sx={{ bgcolor: color, width: 56, height: 56 }} aria-hidden />
        <Box>
          <Typography variant="h6" component="div">
            {title}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          )}
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={onOpen} sx={{ ml: 1 }}>
          {actionLabel} →
        </Button>
      </CardActions>
    </MUICard>
  )
}
