export interface Team {
  name: string
  choice: string
  odds: number
}

export interface Match {
  id: string
  date: string
  title: string
  teams: Team[]
}

export interface Bet {
  match: string
  choice: string
  odds: number
  team: string
}

export interface BetSet {
  id: string
  bets: Bet[]
  amount: string
}

export interface SelectedOdds {
  [matchId: string]: {
    choice: string
    odds: number
  }
}

export interface ModalState {
  type: "alert" | "confirm" | null
  message: string
  onConfirm?: () => void
}
