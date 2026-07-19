def predict_density(history: list, minutes_ahead: int = 15) -> float:
    """
    Exponential smoothing over recent entry-counter readings.
    This is a lightweight statistical forecast, not a trained ML model —
    label it that way on stage, not as 'deep learning'.
    """
    if not history:
        return 0
    if len(history) < 2:
        return history[-1]
    alpha = 0.4
    smoothed = history[0]
    for value in history[1:]:
        smoothed = alpha * value + (1 - alpha) * smoothed
    trend = history[-1] - history[-2]
    return round(smoothed + trend * (minutes_ahead / 5), 2)
