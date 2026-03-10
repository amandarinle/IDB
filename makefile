install:
	pip install -r backend/requirements.txt

run:
	python -m http.server 8000 # static https, change later 

run-backend:
	cd backend && python main.py

seed-backend:
	cd backend && python seed.py

test:
	node --test tests/*_tests.mjs
	PYTHONPATH=backend pytest backend/tests

clean:
	rm -rf __pycache__ .pytest_cache
