install:
	pip install -r requirements.txt

run:
	python -m http.server 8000 # static https, change later 

test:
	pytest

clean:
	rm -rf __pycache__ .pytest_cache
