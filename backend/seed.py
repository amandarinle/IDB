from main import create_app


def main():
    app = create_app({"AUTO_SEED": False})
    stats = app.bootstrap_database(force_seed=True)
    print(stats)


if __name__ == "__main__":
    main()
