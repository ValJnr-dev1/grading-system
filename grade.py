def calculate_grade(score):
    """
    Calculate letter grade based on numeric score.
    
    Args:
        score (float): Score between 0 and 100
        
    Returns:
        tuple: (grade_letter, message)
    """
    if not isinstance(score, (int, float)):
        raise ValueError("Score must be a number")
    
    if score < 0 or score > 100:
        raise ValueError("Score must be between 0 and 100")
    
    if score >= 80:
        return "A", "Excellent work! Outstanding performance!"
    elif score >= 60:
        return "B", "Good job! Above average performance!"
    elif score >= 50:
        return "C", "Satisfactory work. Room for improvement!"
    elif score >= 40:
        return "D", "Passing grade. Consider additional study!"
    else:
        return "F", "Needs improvement. Seek additional help!"

# Test the function
def test_grading():
    test_cases = [
        (85, "A"),
        (65, "B"),
        (55, "C"),
        (45, "D"),
        (35, "F"),
        (80, "A"),
        (60, "B"),
        (50, "C"),
        (40, "D"),
        (0, "F")
    ]
    
    for score, expected_grade in test_cases:
        grade, message = calculate_grade(score)
        assert grade == expected_grade, f"Score {score}: expected {expected_grade}, got {grade}"
    
    return "All tests passed!"

# Run tests
test_result = test_grading()
